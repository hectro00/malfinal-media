#!/bin/bash
# One-time per container (~10 min). Run from the repo root in background: setsid nohup bash engine5/setup.sh > setup.log 2>&1 &   -> ends with SETUP_OK
set -x
# swap: SDXL needs it (8 GB RAM box); without it gen.py is OOM-killed
[ -f /swapf ] || { fallocate -l 8G /swapf && chmod 600 /swapf && mkswap /swapf; }; swapon /swapf || true
npm i --silent --prefix engine5 puppeteer-core@25.16.0
pip install --break-system-packages -q faster-whisper soundfile scipy mido
(apt-get install -y -q fluidsynth fluid-soundfont-gm || (apt-get update -q; apt-get install -y -q fluidsynth fluid-soundfont-gm)) >/dev/null 2>&1
T="torch==2.11.0+cpu --index-url https://download.pytorch.org/whl/cpu"
[ -d qenv ] || { python3 -m venv qenv && qenv/bin/pip install -q torch==2.11.0+cpu torchaudio==2.11.0+cpu --index-url https://download.pytorch.org/whl/cpu && qenv/bin/pip install -q qwen-tts soundfile && qenv/bin/pip install -q --force-reinstall --no-deps torch==2.11.0+cpu torchaudio==2.11.0+cpu --index-url https://download.pytorch.org/whl/cpu; }
[ -d imgenv ] || { python3 -m venv imgenv && imgenv/bin/pip install -q torch==2.11.0+cpu torchvision --index-url https://download.pytorch.org/whl/cpu && imgenv/bin/pip install -q diffusers "transformers==4.57.3" accelerate safetensors "rembg[cpu]" opencv-python-headless; }
for i in 1 2 3; do qenv/bin/python -c "from huggingface_hub import snapshot_download as s; s('Qwen/Qwen3-TTS-12Hz-1.7B-Base')" && break; sleep 200; done
for i in 1 2 3; do imgenv/bin/python -c "from huggingface_hub import snapshot_download as s; s('SG161222/RealVisXL_V5.0_Lightning',allow_patterns=['*.json','*.txt','*fp16.safetensors'],ignore_patterns=['RealVis*'])" && break; sleep 200; done
[ -d ~/.cache/huggingface/hub/models--SG161222--RealVisXL_V5.0_Lightning ] && qenv/bin/python -c "import qwen_tts" && which fluidsynth && echo SETUP_OK
