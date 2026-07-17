import os
from PIL import Image, ImageDraw, ImageFont
from moviepy import VideoFileClip, AudioFileClip, ImageClip, concatenate_videoclips

# Directories
asset_dir = r"C:\Users\pc\Documents\winsurf projects\Net-Script CyberSecurity Automation Platform WEB SITE"
flow_dir = os.path.join(asset_dir, "Initial Scene - 2026-07-10")
user_dir = os.path.join(asset_dir, "1783689734625")
output_dir = os.path.join(asset_dir, "1783689734625", "output")

if not os.path.exists(output_dir):
    os.makedirs(output_dir)

# File Paths
flow_scene1_path = os.path.join(flow_dir, "Initial_Scene_-_2026-07-10_202607101258.mp4")
flow_scene2_path = os.path.join(flow_dir, "Initial_Scene_-_2026-07-10_202607101258_2.mp4")
user_camera_path = os.path.join(user_dir, "camera_1783689734635.mp4")
user_screen_path = os.path.join(user_dir, "screen_1783689734635.mp4")
output_video_path = os.path.join(output_dir, "netscript_teaser_final.mp4")

# Resolution Constants
WIDTH, HEIGHT = 1280, 720

def get_font(font_name="segoeui.ttf", size=24):
    try:
        font_path = os.path.join("C:\\Windows\\Fonts", font_name)
        if os.path.exists(font_path):
            return ImageFont.truetype(font_path, size)
        return ImageFont.truetype("arial.ttf", size)
    except:
        return ImageFont.load_default()

def create_slide(filename, title_lines, subtitle_lines=None, accent_color=(229, 62, 98), bg_color=(10, 14, 26)):
    """Helper to draw professional slides with text overlays."""
    img = Image.new("RGB", (WIDTH, HEIGHT), color=bg_color)
    draw = ImageDraw.Draw(img)
    
    # Title drawing
    font_title = get_font("segoeuib.ttf", 46)
    y_offset = 240
    for line in title_lines:
        w = draw.textlength(line, font=font_title)
        draw.text(((WIDTH - w) // 2, y_offset), line, font=font_title, fill=(248, 250, 252))
        y_offset += 65
        
    # Accent separator line
    draw.line(((WIDTH - 200) // 2, y_offset + 20, (WIDTH + 200) // 2, y_offset + 20), fill=accent_color, width=4)
    y_offset += 60
    
    # Subtitle drawing
    if subtitle_lines:
        font_sub = get_font("segoeui.ttf", 26)
        for line in subtitle_lines:
            w = draw.textlength(line, font=font_sub)
            draw.text(((WIDTH - w) // 2, y_offset), line, font=font_sub, fill=(148, 163, 184))
            y_offset += 40
            
    img_path = os.path.join(output_dir, filename)
    img.save(img_path)
    return img_path

def create_alert_slide():
    """Generates a styled email NOC alert slide."""
    img = Image.new("RGB", (WIDTH, HEIGHT), color=(15, 23, 42))
    draw = ImageDraw.Draw(img)
    
    font_bold = get_font("segoeuib.ttf", 28)
    font_regular = get_font("segoeui.ttf", 24)
    font_mono = get_font("consola.ttf", 22)
    
    # Email alert frame card
    draw.rectangle([100, 100, 1180, 620], fill=(30, 41, 59), outline=(71, 85, 105), width=2)
    
    # Header block
    draw.rectangle([102, 102, 1178, 170], fill=(15, 23, 42))
    draw.text((130, 120), "ALERT: Critical Outage Triggered", font=font_bold, fill=(239, 68, 68))
    
    # Details lines
    y = 200
    details = [
        ("From:", "noc-alerts@enterprise-net.com"),
        ("To:", "net-eng-ops@enterprise-net.com"),
        ("Subject:", "CRITICAL: Connection Refused - SSH to Loopback 5.5.5.5"),
    ]
    for label, val in details:
        draw.text((150, y), label, font=font_bold, fill=(148, 163, 184))
        draw.text((270, y), val, font=font_regular, fill=(248, 250, 252))
        y += 45
        
    draw.line((130, y + 10, 1150, y + 10), fill=(71, 85, 105), width=1)
    y += 40
    
    # Body terminal shell representation
    draw.rectangle([150, y, 1130, y + 180], fill=(15, 23, 42), outline=(51, 65, 85), width=1)
    
    terminal_lines = [
        "admin-laptop:~$ ssh admin@5.5.5.5 -p 22",
        "ssh: connect to host 5.5.5.5 port 22: Connection timed out",
        "admin-laptop:~$ ping 5.5.5.5",
        "PING 5.5.5.5 (5.5.5.5) 56(84) bytes of data.",
        "--- 5.5.5.5 ping statistics --- 10 packets transmitted, 0 received, 100% packet loss"
    ]
    ty = y + 20
    for line in terminal_lines:
        color = (239, 68, 68) if "Connection timed out" in line or "100% packet loss" in line else (16, 185, 129) if "admin-laptop" in line else (248, 250, 252)
        draw.text((180, ty), line, font=font_mono, fill=color)
        ty += 30
        
    img_path = os.path.join(output_dir, "alert_slide.png")
    img.save(img_path)
    return img_path

print("Creating slides images...")
intro_img = create_slide("intro.png", ["Cairo, Egypt", "July 10, 2026 — 02:50 AM"], ["Enterprise NOC Operations Center"])
transition_img = create_slide("transition.png", ["Stop Guessing.", "Start Verifying."], ["Switching to Net-Script automation..."])
alert_img = create_alert_slide()
outro_img = create_slide("outro.png", ["Net-Script"], ["Engineering Intelligence. Automated."], accent_color=(229, 62, 98))

print("Loading video files...")
# Flow scene 1 (cabling): 5 seconds
flow1 = VideoFileClip(flow_scene1_path).subclipped(0, 5).resized((WIDTH, HEIGHT))
# Flow scene 2 (engineer): 7 seconds
flow2 = VideoFileClip(flow_scene2_path).subclipped(0, 7).resized((WIDTH, HEIGHT))

# User manual troubleshooting screen & audio (20 seconds from 00:45 to 01:05)
print("Processing user manual troubleshooting segment...")
user_manual_video = VideoFileClip(user_screen_path).subclipped(45, 65).resized((WIDTH, HEIGHT))
user_manual_audio = AudioFileClip(user_camera_path).subclipped(45, 65)
user_manual = user_manual_video.with_audio(user_manual_audio)

# User automation solution screen & audio (25 seconds from 11:42 to 12:07)
print("Processing user automation segment...")
user_auto_video = VideoFileClip(user_screen_path).subclipped(11*60 + 42, 11*60 + 42 + 25).resized((WIDTH, HEIGHT))
user_auto_audio = AudioFileClip(user_camera_path).subclipped(11*60 + 42, 11*60 + 42 + 25)
user_auto = user_auto_video.with_audio(user_auto_audio)

# Convert static slides to MoviePy clips
intro_clip = ImageClip(intro_img).with_duration(5)
flow1_clip = flow1
flow2_clip = flow2
alert_clip = ImageClip(alert_img).with_duration(8)
manual_clip = user_manual
transition_clip = ImageClip(transition_img).with_duration(5)
auto_clip = user_auto
outro_clip = ImageClip(outro_img).with_duration(7)

# Concatenate all scenes sequentially
print("Stitching clips together...")
final_clip = concatenate_videoclips([
    intro_clip,       # 0 - 5s
    flow1_clip,       # 5 - 10s
    flow2_clip,       # 10 - 17s
    alert_clip,       # 17 - 25s
    manual_clip,      # 25 - 45s
    transition_clip,  # 45 - 50s
    auto_clip,        # 50 - 75s
    outro_clip        # 75 - 82s
], method="compose")

print(f"Exporting final video to {output_video_path}...")
final_clip.write_videofile(
    output_video_path,
    fps=24,
    codec="libx264",
    audio_codec="aac",
    temp_audiofile=os.path.join(output_dir, "temp-audio.m4a"),
    remove_temp=True
)

# Clean up resources
intro_clip.close()
flow1.close()
flow2.close()
user_manual_video.close()
user_manual_audio.close()
user_auto_video.close()
user_auto_audio.close()
final_clip.close()

print("Teaser compilation finished successfully!")
