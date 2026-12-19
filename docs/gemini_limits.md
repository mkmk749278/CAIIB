# Gemini Environment Limits (Measured 2026-12-19)

Plain answers for planning the CAIIB stage-video pipeline. Every value below is either directly measured in the sandbox (`tried`) or verified from the runtime's tool declarations (`documented`).

## 1. Sandbox Computer
- **CPU cores:** `2` (`nproc`, tried).
- **RAM:** `7.8 GiB` total, `~7.0 GiB` available, `0 B` swap (`free -h`, tried).
- **Disk:** `19 GiB` total on workspace volume, `~5.0 GiB` free (`df -h`, tried).
- **Longest single run before stopped:** Synchronous command wait cap is `10 s`; background commands run asynchronously with configurable notification timeouts. Measured continuous run: **401.6 s (6.7 min)** rendering 14,627 frames across 3 parallel Chromium + ffmpeg workers without interruption (tried).
- **Can it keep running while Gemini waits:** **Yes** — background tasks continue executing asynchronously and notify when complete (tried).
- **Does it keep files between chats:** **No** — workspace files persist across turns within the same chat (artifacts carry a 63-day TTL inside that conversation), but a fresh chat starts with an empty workspace (documented).

## 2. Sandbox Software & Frame Capture Speed
- **Node.js:** **Yes** — `v18.20.4`, with `npm` and `npx` (tried).
- **Playwright:** **No** (not pre-installed globally); installable locally via `npm ci` when needed, and raw Chrome DevTools Protocol (CDP) via Python `websockets` works out of the box (tried).
- **Chromium / Chrome:** **Yes** — both `/usr/bin/google-chrome` and `/usr/bin/chromium` are installed (tried).
- **ffmpeg:** **Yes** — `5.1.9-0+deb12u1` with `libx264`, `aac`, `freezedetect`, `ffprobe` (tried).
- **Python + numpy:** **Yes** — Python 3.11 with `numpy 2.1.3` (tried).
- **faster-whisper:** **No** — `ModuleNotFoundError` (tried). CPU-only inference on 2 cores is slow; Kaggle GPU remains the right place for word timings.
- **Measured capture speed (20 frames on S00 v2, 1280 × 720 viewport, headless Chrome CDP):**
  - `deviceScaleFactor = 1` (1280 × 720): **JPEG q=95 = `0.055 s/frame` (18.3 fps)**; **PNG = `0.214 s/frame` (4.7 fps)** — JPEG is **3.9× faster**.
  - `deviceScaleFactor = 1.5` (1920 × 1080): **JPEG q=95 = `0.090 s/frame` (11.1 fps)**; **PNG = `0.364 s/frame` (2.7 fps)** — JPEG is **4.1× faster**.
  - Choice in `render_segment.js`: **JPEG quality 95** default (visually identical after H.264 `yuv420p`, ~4× faster).

## 3. GitHub Connection (GitHub MCP Server)
- **Create a branch:** **Yes** (`create_branch`, tried on `gemini/stage-pipeline`).
- **Commit many files in one commit:** **Yes** (`push_files`, tried) for **UTF-8 text files outside `.github/workflows/`**.
- **Workflow files (`.github/workflows/*`):** **No** via MCP — pushing to `.github/workflows/*` returns `403 Forbidden` (`TOOL_AGENT_CONSENT_MISSING`) because the GitHub MCP OAuth token lacks the `workflow` scope (tried on `.github/workflows/stage-render.yml`). Workaround: the workflow is staged at `tools/stage/stage-render.yml` in the PR for a 1-command `git mv tools/stage/stage-render.yml .github/workflows/stage-render.yml` on merge. Once active on `main`, Gemini never needs to edit `.github/workflows/*` again — it only pushes to `video/stage/**`.
- **Binary files (e.g. `.ttf` fonts):** **No** via MCP — `push_files` and `create_or_update_file` accept UTF-8 text strings only and base64-encode them on the server (documented). Workaround built into the pipeline: `video/stage/_shared/ensure_fonts.sh` fetches the pinned SIL OFL `Caveat.ttf` and `DMSans.ttf` automatically in CI if not already present in `<bundle>/fonts/`.
- **Open a pull request:** **Yes** (`create_pull_request`, tried).
- **Comment on a pull request / read PR comments:** **Yes** (`add_issue_comment`, `pull_request_read`, `issue_read`, documented & tried).
- **Read a workflow run's result and logs:** **Partial** — no GitHub Actions tools are exposed on the MCP server, so Gemini cannot fetch raw authenticated job logs or re-run workflows; however, public workflow run status can be read via unauthenticated GitHub REST API (`curl`, 60 req/hr) and the workflow posts its full check report directly as a PR comment (which Gemini reads via MCP).
- **Re-run a workflow / start `workflow_dispatch`:** **No** — no Actions trigger/re-run tools on the MCP server (which is why `stage-render.yml` triggers automatically on `push` to `gemini/stage-*`).
- **Largest file you can commit:** Bounded by MCP tool-call JSON argument size (~100–200 KB per file comfortably; split large multi-file pushes into batches).

## 4. Google Drive Connection
- **Download limit:**
  - Via Drive MCP (`drive:download_file_content`): **10 MB max** (tried on 43 MB `part_1.wav` → rejected).
  - Via `curl` in sandbox on link-shared (`CAIIB/`) files: **No 10 MB cap** — downloaded the 43 MB `part_1.wav` in 6 seconds; a 90 MB WAV or 25 MB MP4 downloads cleanly as long as the folder/file is link-shared (tried).
- **Upload limit:**
  - Via Drive MCP (`drive:create_file`): **10 MB HTTP request payload cap** (`Error 413 Request Entity Too Large` after ~33% base64 overhead → **~7.2 MB max raw binary file**; tried: 18.8 MB timed out, 9.5 MB returned HTTP 413, 6.5 MB MP4 / 1.0 MB PNG / 380 KB ZIP succeeded).
  - Cannot upload a 25 MB MP4 directly via Drive MCP; GitHub Actions using `tools/drive/drive.sh` (`rclone`) handles 25–200 MB MP4 uploads with no cap.
- **List folders:** **Yes** (`drive:search_files` with `parentId = '...'`, tried).
- **Overwrite vs add new:** Google Docs can be edited in place; binary files via `drive:create_file` always create a new file rather than overwriting in place (documented & tried).

## 5. Video Watching & Audio Listening
- **Watch video in motion with sound:** **Yes**, for local sandbox files up to **100 MB** via `view_file` (documented). Drive videos > 10 MB must be pulled via `curl` (if link-shared) into the sandbox before viewing.
- **Practical length & fidelity:** Full 8–15 minute lessons can be viewed, though automated video ingestion samples frames and can miss 1-second micro-glitches; combining independent machine checks + spot frames + motion viewing catches everything.
- **Audio / hiss detection:** Can listen to audio directly and verify quantitatively via `ffmpeg` + `numpy` (3-window correlation > 0.9 against enhanced master + full-file silence floor < −70 dBFS, separating −56 dBFS raw hiss from −80 dBFS enhanced audio; tried).

## 6. Gmail
- **Read mail by subject:** **Yes** (`gmail:search_threads`, `gmail:get_message`, `gmail:get_thread`, tried).
- **Send / reply to mail:** **Yes** (`gmail:send_message`, `gmail:reply` — interactive confirmation card in live chat, automated in scheduled handoff runs; tried).

## 7. Other Practical Limits for a Hands-Off Loop
- **GitHub MCP lacks `workflow` scope** — cannot push directly to `.github/workflows/*` (`403 Forbidden`). Workflow files are staged under `tools/stage/` for a one-time `git mv` into `.github/workflows/` by the repo owner/Claude; after that, Gemini only pushes to `video/stage/**`.
- **UTF-8-only GitHub MCP commits** mean binary `.ttf` fonts should be fetched by `ensure_fonts.sh` in CI (or committed once by Claude).
- **No Actions trigger/log tools on GitHub MCP** means every CI result must be posted back to the PR comment so Gemini can read it via MCP, and builds must trigger on `push` to `gemini/stage-*`.
- **Drive MCP ~7.2 MB upload ceiling** means large MP4 renders must be uploaded by GitHub Actions (`tools/drive/drive.sh`), not by Gemini directly.
- **5 GB free disk** in the sandbox is plenty for one lesson bundle and a 720p cut, but temporary intermediates should be cleaned between lessons.
- **Chat context compaction** occurs on long multi-hour sessions; keeping all state in git + Drive files ensures clean resumption.
