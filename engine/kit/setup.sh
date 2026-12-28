#!/bin/bash
# usage: setup.sh STORY  -> prepares ~/work/STORY with kit + story files
set -e
K=$(cd "$(dirname "$0")" && pwd); W=/home/claude/work/$1; mkdir -p $W /home/claude/reel; cd /home/claude/reel
[ -d node_modules/three ] || npm i three@0.180 >/dev/null 2>&1
python3 -c "import kokoro_onnx,soundfile" 2>/dev/null || pip install --break-system-packages -q kokoro-onnx soundfile
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s kokoro.onnx ] || curl -sSL -o kokoro.onnx $B/kokoro-v1.0.int8.onnx
[ -s voices.bin ] || curl -sSL -o voices.bin $B/voices-v1.0.bin
cp $K/{lib.js,index.html,cap.ttf,voice.py,sound.py,render.py,sheet.py} $K/../../stories/$1/* $W/
ln -sfn /home/claude/reel/node_modules $W/node_modules; ln -sf /home/claude/reel/{kokoro.onnx,voices.bin} $W/
