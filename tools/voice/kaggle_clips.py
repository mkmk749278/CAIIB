"""Clip-pair word check on a Kaggle T4 (2026-12-18): for each suspect time, the same window of the raw and the
enhanced take is transcribed with faster-whisper large-v3. A full-take transcript drops and re-spells words at random;
a short clip of both takes through the strongest model shows whether the enhancer really changed a word.

Usage: python tools/voice/kaggle_clips.py <slug> <spots.json> --datasets <raw takes ds> --kernels <enhance job>
spots.json = [{"id": "A00_part_2", "t": 199.1}, ...] (raw file <id>.mp3, enhanced <id>.wav, found under the sources;
an id may carry its folder, "caiib-a17-voice/part_1", when several lessons share file names: exactly one match or the job stops)
Output /kaggle/working/clips.json = [{"id", "t", "raw", "enh"}].
"""
import argparse, json, os, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kaggle_maya import USER, kaggle

JOB = r'''
import subprocess, glob, os, json, sys
if not os.environ.get("CW_READY"):
    subprocess.run("pip install -q faster-whisper nvidia-cublas-cu12 'nvidia-cudnn-cu12==9.*'", shell=True)
    import nvidia.cublas.lib, nvidia.cudnn.lib
    libs = [list(nvidia.cublas.lib.__path__)[0], list(nvidia.cudnn.lib.__path__)[0]]
    env = dict(os.environ, CW_READY="1", LD_LIBRARY_PATH=":".join(libs + [os.environ.get("LD_LIBRARY_PATH", "")]))
    os.execve(sys.executable, [sys.executable, os.path.abspath(__file__)], env)
import numpy as np
from faster_whisper import WhisperModel
m = WhisperModel("large-v3", device="cuda", compute_type="float16")
all_files = [f for f in glob.glob("/kaggle/input/**/*", recursive=True) if f.endswith((".mp3", ".wav"))]
def find(name):
    # an id may carry its folder ("caiib-a17-voice/part_1") when several lessons share file names (2026-12-21)
    hits = [f for f in all_files if f.endswith("/" + name)]
    if len(hits) != 1:
        raise SystemExit(f"{name}: {len(hits)} matching files")
    return hits[0]
spots = __SPOTS__
out = []
def text(f, t0, dur):
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(t0), "-t", str(dur), "-i", f, "-ac", "1", "-ar", "16000",
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    segs, _ = m.transcribe(np.frombuffer(pcm, np.float32), beam_size=5, temperature=0, language="en",
                           condition_on_previous_text=False, vad_filter=False)
    return " ".join(s.text.strip() for s in segs)
for s in spots:
    t0 = max(0, s["t"] - 3)
    out.append(dict(s, raw=text(find(s["id"] + ".mp3"), t0, 9), enh=text(find(s["id"] + ".wav"), t0, 9)))
    print(len(out), s["id"], s["t"], flush=True)
json.dump(out, open("/kaggle/working/clips.json", "w"), indent=0)
print("DONE")
'''

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("slug"); ap.add_argument("spots")
    ap.add_argument("--datasets", nargs="*", default=[]); ap.add_argument("--kernels", nargs="*", default=[])
    a = ap.parse_args()
    d = tempfile.mkdtemp()
    open(f"{d}/{a.slug}.py", "w").write(JOB.replace("__SPOTS__", json.dumps(json.load(open(a.spots)))))
    json.dump({"id": f"{USER}/{a.slug}", "title": a.slug, "code_file": f"{a.slug}.py", "language": "python",
               "kernel_type": "script", "is_private": True, "enable_gpu": True, "enable_tpu": False,
               "enable_internet": True, "machine_shape": "NvidiaTeslaT4",
               "dataset_sources": [f"{USER}/{x}" for x in a.datasets],
               "kernel_sources": [f"{USER}/{x}" for x in a.kernels],
               "competition_sources": [], "model_sources": []}, open(f"{d}/kernel-metadata.json", "w"))
    kaggle("kernels", "push", "-p", d)
