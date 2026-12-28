#!/bin/bash
# usage: build.sh STORY  (run setup.sh, voice.py and stills first) -> videos/STORY.mp4
set -e
R=$(cd "$(dirname "$0")/../.." && pwd); cd /home/claude/work/$1; rm -f s?.mp4; python3 sound.py
N=$(python3 -c "import json;print(len(json.load(open('tl.json'))))")
python3 render.py full $(seq 0 2 $((N-1))) & A=$!; python3 render.py full $(seq 1 2 $((N-1))) & C=$!; wait $A; wait $C
for i in $(seq 0 $((N-1))); do [ -s s$i.mp4 ]; echo "file s$i.mp4"; done > l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -movflags +faststart $R/videos/$1.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames -show_entries format=size,duration -of compact $R/videos/$1.mp4
