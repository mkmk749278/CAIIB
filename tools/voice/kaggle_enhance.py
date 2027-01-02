"""Run Resemble Enhance (MIT) on a free Kaggle T4 over voice takes, and bring the enhanced audio back.

Why (2026-11-20, PLAYBOOK §5f): on Maya 2 (24 kHz output) it restores the 12-22 kHz range and clears the pauses; on
the session CPU it runs at about 6x slower than real time, so whole lessons go to the GPU.

Inputs are mounted read-only from other Kaggle sources: the output of a kaggle_maya.py job (kernel slug) and/or a
private dataset of audio files. Every .wav/.mp3 found under each source is enhanced; the result keeps the folder name
of its source: /kaggle/working/enh/<source>/<file>.wav (44.1 kHz).

Usage:
  python tools/voice/kaggle_enhance.py from-drive A01     owner's takes BFM/A01/voice/part_*.mp3 -> BFM/A01/voice_enhanced/
  python tools/voice/kaggle_enhance.py run <slug> --kernels caiib-a07-full-vasant ... --datasets caiib-a07-elevenlabs
  python tools/voice/kaggle_maya.py wait <slug>
  python tools/voice/kaggle_maya.py get  <slug> <dir>
"""
import argparse, glob, json, os, re, subprocess, sys, tempfile, time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kaggle_maya import USER, kaggle  # same proxy-token handling

JOB = r'''
import subprocess, os, glob, time
def sh(c):
    print("$", c, flush=True); r = subprocess.run(c, shell=True, capture_output=True, text=True)
    print(r.stdout[-3000:], r.stderr[-3000:], flush=True); return r.returncode
sh("nvidia-smi --query-gpu=name --format=csv")
# resemble-enhance pins torch 2.1.1, which has no wheels for Kaggle's newer Python: give it its own Python 3.11
sh("pip install -q uv && uv venv -q -p 3.11 /kaggle/tmp/re")
PY = "/kaggle/tmp/re/bin/python"
E = "VIRTUAL_ENV=/kaggle/tmp/re DS_BUILD_OPS=0 uv pip install --python /kaggle/tmp/re/bin/python"
sh(f"{E} --index-url https://download.pytorch.org/whl/cu121 torch==2.1.1 torchaudio==2.1.1")
# the package pins old gradio/pandas/matplotlib that need not be there: install it bare plus what inference imports
sh(f"{E} --index-url https://pypi.org/simple --no-deps resemble-enhance")
sh(f"{E} --index-url https://pypi.org/simple 'numpy<2' setuptools deepspeed==0.12.4 celluloid==0.2.0 librosa==0.10.1 "
   "omegaconf==2.3.0 rich tqdm resampy==0.4.2 tabulate scipy soundfile matplotlib pandas ptflops")
sh(f"{PY} -c 'import torch; print(\"cuda\", torch.cuda.is_available())'")
# The package fetches its weights with `git lfs`, which Kaggle lacks: fetch them over the Hub API and skip its git step
sh(f"{E} --index-url https://pypi.org/simple huggingface_hub")
PATCH = r"""
import pathlib, re, resemble_enhance.enhancer.download as d
from huggingface_hub import snapshot_download
snapshot_download("ResembleAI/resemble-enhance", local_dir=str(d.REPO_DIR), allow_patterns=["enhancer_stage2/*"])
p = pathlib.Path(d.__file__); s = p.read_text()
p.write_text(s.replace('logger.info("Downloading the model...")', 'return REPO_DIR / "enhancer_stage2"'))
print("weights", sorted(x.name for x in (d.REPO_DIR / "enhancer_stage2").rglob("*") if x.is_file()))
"""
open("/kaggle/tmp/patch.py", "w").write(PATCH)
sh(f"{PY} /kaggle/tmp/patch.py")
os.makedirs("/kaggle/tmp/in", exist_ok=True)
# Kaggle mounts sources as /kaggle/input/<notebooks|datasets>/<user>/<slug> (older images: /kaggle/input/<slug>)
srcs = glob.glob("/kaggle/input/*/*/*") if glob.glob("/kaggle/input/notebooks") + glob.glob("/kaggle/input/datasets") \
    else glob.glob("/kaggle/input/*")
for src in sorted(s for s in srcs if os.path.isdir(s)):
    name = os.path.basename(src)
    files = sorted(glob.glob(f"{src}/**/*.wav", recursive=True) + glob.glob(f"{src}/**/*.mp3", recursive=True))
    d = f"/kaggle/tmp/in/{name}"; os.makedirs(d, exist_ok=True)
    for f in files:
        out = f"{d}/{os.path.splitext(os.path.basename(f))[0]}.wav"
        if sh(f"ffmpeg -v error -y -i '{f}' -c:a pcm_s16le '{out}'") != 0:
            sh(f"{PY} -c \"import soundfile as s; a,r=s.read('{f}'); s.write('{out}',a,r)\"")
    print(name, len(files), "files", flush=True)
    t = time.time()
    sh(f"/kaggle/tmp/re/bin/resemble-enhance {d} /kaggle/working/enh/{name} --device __DEV__ __ARGS__")
    print("ENHANCED", name, round(time.time() - t), "s", flush=True)
sh("ls -la /kaggle/working/enh/*")
print("DONE", flush=True)
'''


def drive(*a):
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
    return subprocess.run([os.path.join(root, "tools/drive/drive.sh"), *a], check=True, capture_output=True,
                          text=True).stdout


def from_drive(video):
    """Owner's takes in Drive BFM/<video>/voice/ (part_*.mp3) -> enhanced WAVs in BFM/<video>/voice_enhanced/."""
    tag = re.sub(r"[^a-z0-9]+", "-", video.lower()).strip("-")
    ds, slug = f"caiib-{tag}-voice", f"caiib-{tag}-enh"
    d = tempfile.mkdtemp()
    os.environ["GDRIVE_INCLUDE"] = os.environ.get("TAKES", "part_*.mp3")  # TAKES overrides the file pattern
    drive("pull", f"BFM/{video}/voice", d)
    files = sorted(f for f in os.listdir(d) if f.endswith(".mp3"))
    if not files:
        sys.exit(f"no {os.environ['GDRIVE_INCLUDE']} in Drive BFM/{video}/voice/")
    print("takes:", files, flush=True)
    json.dump({"title": ds, "id": f"{USER}/{ds}", "licenses": [{"name": "other"}]},
              open(f"{d}/dataset-metadata.json", "w"))
    kaggle("datasets", "create", "-p", d)  # first time
    kaggle("datasets", "version", "-p", d, "-m", "takes")  # later times (fails harmlessly on the first)
    time.sleep(90)  # Kaggle needs a moment before a new dataset version can be attached
    run(slug, [], [ds])
    me = os.path.join(os.path.dirname(os.path.abspath(__file__)), "kaggle_maya.py")
    subprocess.run([sys.executable, me, "wait", slug], check=True)
    out = tempfile.mkdtemp()
    subprocess.run([sys.executable, me, "get", slug, out], check=True)
    enh = sorted(glob.glob(f"{out}/enh/*/*.wav"))
    if len(enh) != len(files):
        sys.exit(f"enhanced {len(enh)} of {len(files)} takes; see the log in {out}")
    print(drive("push", f"BFM/{video}/voice_enhanced", *enh))


def one(src, dst, name, minutes):
    """One recorded part, for voice-enhance.yml (place = kaggle). Kaggle may let a job wait for hours: after `minutes` it is given up (exit 3) and the caller's machine does the part."""
    tag = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-") + f"-{int(time.time()) % 10**7}"  # a new name each time: an old upload of the same part would be cleaned again
    ds, slug = f"caiib-{tag}-voice", f"caiib-{tag}-enh"
    d = tempfile.mkdtemp(); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, f"{d}/{tag}.wav"], check=True)
    json.dump({"title": ds, "id": f"{USER}/{ds}", "licenses": [{"name": "other"}]}, open(f"{d}/dataset-metadata.json", "w"))
    kaggle("datasets", "create", "-p", d); time.sleep(60)
    run(slug, [], [ds]); end = time.time() + minutes * 60; said = ""
    while time.time() < end:
        time.sleep(120); said = state(slug)  # asking more often made Kaggle refuse (28 Dec 2026)
        if "COMPLETE" in said.upper(): break
        if "ERROR" in said.upper() or "CANCEL" in said.upper(): sys.exit(f"Kaggle: {said}")
    else: print("Kaggle did not finish in time:", said); sys.exit(3)
    o = tempfile.mkdtemp(); kaggle("kernels", "output", f"{USER}/{slug}", "-p", o)
    w = glob.glob(f"{o}/enh/*/{tag}.wav")
    if not w: sys.exit("Kaggle: no cleaned file came back")
    os.makedirs(os.path.dirname(dst) or ".", exist_ok=True); __import__("shutil").copy(w[0], dst); print("cleaned on Kaggle")


def state(slug):
    import contextlib, io
    b = io.StringIO()
    with contextlib.redirect_stdout(b), contextlib.redirect_stderr(b):
        try: kaggle("kernels", "status", f"{USER}/{slug}")
        except Exception as e: print(e)
    return b.getvalue().strip()[-200:]


def run(slug, kernels, datasets):
    d = tempfile.mkdtemp()
    # RE_ARGS: extra resemble-enhance options for a re-enhance of damaged clips, e.g. "--tau 0.1" (PLAYBOOK §5f)
    open(f"{d}/{slug}.py", "w", encoding="utf-8").write(JOB.replace("__DEV__", "cpu" if os.environ.get("KAGGLE_CPU") == "1" else "cuda").replace("__ARGS__", os.environ.get("RE_ARGS", "")))
    json.dump({"id": f"{USER}/{slug}", "title": slug, "code_file": f"{slug}.py", "language": "python",
               "kernel_type": "script", "is_private": True, "enable_gpu": os.environ.get("KAGGLE_CPU") != "1", "enable_tpu": False,
               "enable_internet": True, **({} if os.environ.get("KAGGLE_CPU") == "1" else {"machine_shape": "NvidiaTeslaT4"}),
               "dataset_sources": [f"{USER}/{x}" for x in datasets],
               "kernel_sources": [f"{USER}/{x}" for x in kernels],
               "competition_sources": [], "model_sources": []}, open(f"{d}/kernel-metadata.json", "w"))
    kaggle("kernels", "push", "-p", d)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["run", "from-drive", "one"])
    ap.add_argument("slug", help="job slug (run) or video id (from-drive)")
    ap.add_argument("--kernels", nargs="*", default=[])
    ap.add_argument("--datasets", nargs="*", default=[])
    ap.add_argument("--src"); ap.add_argument("--dst"); ap.add_argument("--minutes", type=int, default=60)
    a = ap.parse_args()
    if a.cmd == "one": sys.exit(one(a.src, a.dst, a.slug, a.minutes))
    from_drive(a.slug) if a.cmd == "from-drive" else run(a.slug, a.kernels, a.datasets)
