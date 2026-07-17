from PIL import Image
import os

input_path = r"C:\Users\pc\.gemini\antigravity\brain\2706c8d5-6fa9-4fa4-958d-8f16eedba406\auto_remediation_flow_1775595759776.webp"
output_path = r"e:\Net-Script CyberSecurity Automation Platform WEB SITE\website\media_auto_remediation_demo.webp"

im = Image.open(input_path)
frames = []
durations = []
for frame in range(im.n_frames):
    im.seek(frame)
    # copy the frame
    new_frame = im.copy()
    # reduce duration to speed up by 1.5x
    duration = im.info.get('duration', 100)
    durations.append(int(duration / 1.5))
    frames.append(new_frame)

frames[0].save(output_path, save_all=True, append_images=frames[1:], loop=0, duration=durations)
print(f"Saved to {output_path}")
