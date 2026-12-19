
import base64
import os

# Minimal valid MP3 frame (silence)
mp3_b64 = "/+MYxAAAAANIAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq"

audio_files = ["hund.mp3", "minder_verb.mp3", "bonder.mp3", "skalen.mp3", "kaffe.mp3", "togstation.mp3", "blaeser.mp3"]
output_dir = "public/audio"

for filename in audio_files:
    path = os.path.join(output_dir, filename)
    with open(path, "wb") as f:
        f.write(base64.b64decode(mp3_b64))
    print(f"Created {path}")
