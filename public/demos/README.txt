LearnForge — Demo videos
=========================

Drop your demo video files into THIS folder. The homepage demo gallery
looks for these exact filenames (defined in src/data.js):

  online-course.mp4          (the big "FEATURED" tile)
  sop-training.mp4
  warning-letter.mp4
  investor-pitch.mp4
  lecture-slides.mp4

Optional poster images (shown before the video loads). Same name, .jpg:

  online-course.jpg
  sop-training.jpg
  warning-letter.jpg
  investor-pitch.jpg
  lecture-slides.jpg

How it works
------------
- As soon as a matching .mp4 exists, the tile plays it AUTOMATICALLY
  (muted + looping, with controls so viewers can unmute/scrub). No click needed.
- The full video is shown (letterboxed on black) so nothing is cropped.
- If a file is missing, the tile shows a placeholder telling you exactly
  which path to drop the file at.

NOTE: filenames changed in this version.
  - "product-launch.mp4"  ->  rename to  "investor-pitch.mp4"
  - "instrument-calibration.mp4"  ->  rename to  "lecture-slides.mp4"

Want different tiles, titles, or filenames?
Edit the `demos` array in src/data.js — each entry has:
  { tag, title, meta, src, poster, variant, featured }

Recommended specs
-----------------
- Format: MP4 (H.264 + AAC) for broad browser support (.mov often won't play inline)
- Resolution: 1080p (1920x1080), 16:9
- Keep files reasonably small for web (a few MB to tens of MB)
