import os
import numpy as np
from moviepy import VideoFileClip
from PIL import Image

asset_dir = r"C:\Users\pc\Documents\winsurf projects\Net-Script CyberSecurity Automation Platform WEB SITE"
video_path = os.path.join(asset_dir, "1783689734625", "screen_1783689734635.mp4")
output_dir = os.path.join(asset_dir, "1783689734625", "thumbnails")

if not os.path.exists(output_dir):
    os.makedirs(output_dir)

print(f"Loading clip from {video_path}...")
clip = VideoFileClip(video_path)
duration = clip.duration

# Extract a frame every 20 seconds
interval = 20.0
timestamps = np.arange(0, duration, interval)

print(f"Extracting {len(timestamps)} frames...")
for t in timestamps:
    try:
        # Get frame as numpy array (RGB)
        frame = clip.get_frame(t)
        
        # Convert to PIL Image and resize to save space (e.g. 480x270)
        img = Image.fromarray(frame)
        img_resized = img.resize((480, 270))
        
        # Save frame
        frame_name = f"frame_{int(t):04d}s.png"
        img_resized.save(os.path.join(output_dir, frame_name))
    except Exception as e:
        print(f"Error extracting frame at {t}s: {e}")

clip.close()
print("Done extracting frames!")
