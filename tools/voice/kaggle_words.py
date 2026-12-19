"""Word timings for many takes on a free Kaggle T4 (faster-whisper), for check_enhanced-style word checks.

Why (2026-12-18): a lesson batch (24 takes, 3.4 h) would take hours to transcribe twice on the session CPU.
Every .wav/.mp3 under the given Kaggle sources is transcribed with word timestamps; output
/kaggle/working/words/<source>/<file>.json = [[word, start], ...] (lower-case tokens, same tokenising as
check_enhanced.py). Compare raw vs enhanced locally with check_words.py.

Usage:
  python tools/voice/kaggle_words.py <slug> [--model medium.en] --datasets caiib-voice-... --kernels caiib-enh-...
  python tools/voice/kaggle_maya.py wait <slug>;  python tools/voice/kaggle_maya.py get <slug> <dir>
"""
import argparse, json, os, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kaggle_maya import USER, kaggle

JOB = r'''
import subprocess, glob, os, json, re, time
import sys
if not os.environ.get("CW_READY"):
    subprocess.run("pip install -q faster-whisper nvidia-cublas-cu12 'nvidia-cudnn-cu12==9.*'", shell=True)
    import nvidia.cublas.lib, nvidia.cudnn.lib
    libs = [list(nvidia.cublas.lib.__path__)[0], list(nvidia.cudnn.lib.__path__)[0]]
    env = dict(os.environ, CW_READY="1", LD_LIBRARY_PATH=":".join(libs + [os.environ.get("LD_LIBRARY_PATH", "")]))
    os.execve(sys.executable, [sys.executable, os.path.abspath(__file__)], env)
from faster_whisper import WhisperModel
import numpy as np
m = WhisperModel("__MODEL__", device="cuda", compute_type="float16")
srcs = [s for s in glob.glob("/kaggle/input/*/*/*") + glob.glob("/kaggle/input/*") if os.path.isdir(s)]
for f in sorted(x for s in srcs for x in glob.glob(f"{s}/**/*", recursive=True) if x.endswith((".wav", ".mp3", ".flac"))):
    name = os.path.relpath(f, "/kaggle/input").replace("/", "__")
    out = f"/kaggle/working/words/{name}.json"; os.makedirs(os.path.dirname(out), exist_ok=True)
    t = time.time()
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    segs, _ = m.transcribe(np.frombuffer(pcm, dtype=np.float32), word_timestamps=True, beam_size=5, condition_on_previous_text=False, language="en")
    if __ENDS__:  # [word, start, end] per whisper word, spelling kept (stage word timings)
        w = [[x.word.strip(), round(x.start, 3), round(x.end, 3)] for s in segs for x in s.words]
    else:
        w = [[tok, round(x.start, 2)] for s in segs for x in s.words for tok in re.findall(r"[a-z0-9]+", x.word.lower().replace("'", ""))]
    json.dump(w, open(out, "w")); print(name, len(w), round(time.time() - t), "s", flush=True)
print("DONE", flush=True)
'''

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("slug"); ap.add_argument("--model", default="medium.en")
    ap.add_argument("--ends", action="store_true", help="write [word, start, end] with whisper's spelling (stage videos)")
    ap.add_argument("--datasets", nargs="*", default=[]); ap.add_argument("--kernels", nargs="*", default=[])
    a = ap.parse_args()
    d = tempfile.mkdtemp()
    open(f"{d}/{a.slug}.py", "w").write(JOB.replace("__MODEL__", a.model).replace("__ENDS__", str(a.ends)))
    json.dump({"id": f"{USER}/{a.slug}", "title": a.slug, "code_file": f"{a.slug}.py", "language": "python",
               "kernel_type": "script", "is_private": True, "enable_gpu": True, "enable_tpu": False,
               "enable_internet": True, "machine_shape": "NvidiaTeslaT4",
               "dataset_sources": [f"{USER}/{x}" for x in a.datasets],
               "kernel_sources": [f"{USER}/{x}" for x in a.kernels],
               "competition_sources": [], "model_sources": []}, open(f"{d}/kernel-metadata.json", "w"))
    kaggle("kernels", "push", "-p", d)
