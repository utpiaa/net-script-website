import os
from moviepy import VideoFileClip, AudioFileClip

asset_dir = r"C:\Users\pc\Documents\winsurf projects\Net-Script CyberSecurity Automation Platform WEB SITE"
flow_dir = os.path.join(asset_dir, "Initial Scene - 2026-07-10")
user_dir = os.path.join(asset_dir, "1783689734625")

files = {
    "flow_scene1": os.path.join(flow_dir, "Initial_Scene_-_2026-07-10_202607101258.mp4"),
    "flow_scene2": os.path.join(flow_dir, "Initial_Scene_-_2026-07-10_202607101258_2.mp4"),
    "user_camera": os.path.join(user_dir, "camera_1783689734635.mp4"),
    "user_screen": os.path.join(user_dir, "screen_1783689734635.mp4")
}

for name, path in files.items():
    if not os.path.exists(path):
        print(f"[MISSING] {name} not found at {path}")
        continue
    
    # Try reading as AudioFileClip first for camera if it fails as Video
    if name == "user_camera":
        try:
            audio = AudioFileClip(path)
            print(f"[OK] {name} (as Audio):")
            print(f"   Duration: {audio.duration:.2f}s")
            audio.close()
            continue
        except Exception as audio_err:
            print(f"[INFO] Tried AudioFileClip but failed: {audio_err}")

    try:
        clip = VideoFileClip(path)
        print(f"[OK] {name}:")
        print(f"   Path: {path}")
        print(f"   Duration: {clip.duration:.2f}s")
        print(f"   Resolution: {clip.w}x{clip.h}")
        print(f"   Has Audio: {clip.audio is not None}")
        clip.close()
    except Exception as e:
        print(f"[ERROR] Error reading {name}: {e}")
