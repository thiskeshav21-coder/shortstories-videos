# Making a video
1. `stories/NAME/story.json`: narration (8 scenes, 1-2 lines each, about 30-37 s), music bpm/key, sound cues.
2. `stories/NAME/story.js`: 8 scene functions `(t, marks, duration)`; copy the pattern in `stories/marathon`.
3. `bash engine/kit/setup.sh NAME`, then in `/home/claude/work/NAME`: `python3 voice.py`, `python3 render.py still SCENE:SECONDS ...`, `python3 sheet.py`, look at `sheet.jpg`, fix framing.
4. `bash engine/kit/build.sh NAME` writes `videos/NAME.mp4`. Look at sampled frames before posting.
Framing: at fov 42 the visible half-width is 0.216 x camera distance. Labels sit in the top sixth, captions at 69% height.
Characters are original block people and animals: no brand logos or known characters.
Endings: add a ninth scene in story.json starting with "Subscribe ..." or "Which ..." plus "outro":1, and the kit draws the shared ending. Alternate the two.
