import os
import glob
import numpy as np
from PIL import Image

asset_dir = r"C:\Users\pc\Documents\winsurf projects\Net-Script CyberSecurity Automation Platform WEB SITE"
thumbnails_dir = os.path.join(asset_dir, "1783689734625", "thumbnails")

frame_files = sorted(glob.glob(os.path.join(thumbnails_dir, "frame_*.png")))

print("Frame Timeline Classification:")
print("---------------------------------")
for path in frame_files:
    img = Image.open(path)
    arr = np.array(img)
    
    # Calculate mean brightness (across RGB)
    mean_val = np.mean(arr)
    
    # Calculate mean color channels to detect blue tint of the GUI
    mean_r = np.mean(arr[:, :, 0])
    mean_g = np.mean(arr[:, :, 1])
    mean_b = np.mean(arr[:, :, 2])
    
    # Simple classification heuristic
    filename = os.path.basename(path)
    seconds = int(filename.split("_")[1].split("s")[0])
    
    # If the screen is very dark, it's CLI or black transition
    if mean_val < 15:
        category = "CLI / Terminal / Idle"
    elif mean_b > mean_r + 5 and mean_val > 15:
        category = "Net-Script GUI (Dark Blue Theme)"
    else:
        category = "Web Browser / Other Screen"
        
    print(f"Time: {seconds:4d}s | Brightness: {mean_val:6.2f} (R:{mean_r:.1f}, G:{mean_g:.1f}, B:{mean_b:.1f}) | State: {category}")
