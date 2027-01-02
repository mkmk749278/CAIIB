"""Clean one recorded part (Resemble Enhance) on a Modal GPU: minutes instead of the 30 to 100 minutes of a GitHub machine (2 Jan 2027).
Started by voice-enhance.yml when tools/voice/auto.py gives the part to Modal:  modal run tools/modal/voice.py --src in/part_2.wav --dst out/part_2.wav --args "--tau 0.1"
The sound goes in and comes back with the call: no Drive key in Modal. Prints "USD 0.061" (list prices) as its last line; the caller books it (tools/modal/book.py), so the month's free credit is never passed."""
import subprocess, time
from pathlib import Path
import modal

USD_S = 0.000164 + 2 * 0.0000131 + 8 * 0.00000222   # T4 + 2 cores + 8 GiB, a second


def weights():
    import resemble_enhance.enhancer.download as d
    from huggingface_hub import snapshot_download
    snapshot_download("ResembleAI/resemble-enhance", local_dir=str(d.REPO_DIR), allow_patterns=["enhancer_stage2/*"])
    p = Path(d.__file__); s = p.read_text(); t = s.replace('logger.info("Downloading the model...")', 'return REPO_DIR / "enhancer_stage2"')
    assert t != s
    p.write_text(t)


image = (
    modal.Image.debian_slim(python_version="3.11").apt_install("ffmpeg", "git", "libsndfile1")
    .pip_install("torch==2.1.1", "torchaudio==2.1.1", index_url="https://download.pytorch.org/whl/cu121")
    .run_commands("pip install --no-deps resemble-enhance==0.0.1")
    .env({"DS_BUILD_OPS": "0"})
    .pip_install("numpy<2", "setuptools<70", "deepspeed==0.12.4", "celluloid==0.2.0", "librosa==0.10.1", "omegaconf==2.3.0", "rich", "tqdm", "resampy==0.4.2",
                 "tabulate", "scipy", "soundfile", "matplotlib", "pandas", "ptflops", "huggingface_hub")
    .run_function(weights)
)
app = modal.App("caiib-voice", image=image)


@app.function(gpu="T4", cpu=2.0, memory=8192, timeout=2400, max_containers=4, scaledown_window=5, retries=0)
def clean(wav: bytes, args: str) -> tuple[bytes, float]:
    t = time.time(); i, o = Path("/tmp/in"), Path("/tmp/out")
    for d in (i, o):
        d.mkdir(exist_ok=True)
        for f in d.iterdir(): f.unlink()
    (i / "a.wav").write_bytes(wav)
    subprocess.run(["resemble-enhance", str(i), str(o), "--device", "cuda", *args.split()], check=True)
    return (o / "a.wav").read_bytes(), time.time() - t


@app.local_entrypoint()
def main(src: str, dst: str, args: str = ""):
    out, s = clean.remote(Path(src).read_bytes(), args)
    Path(dst).parent.mkdir(parents=True, exist_ok=True); Path(dst).write_bytes(out)
    print(f"{s:.0f} s on the GPU"); print(f"USD {(s + 30) * USD_S:.3f}")  # 30 s for the start of the machine
