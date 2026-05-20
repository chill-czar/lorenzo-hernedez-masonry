import os
import re

import os
import glob

import os
import glob

# Search for the content.md files in the system_generated directory recursively
base_dir = "/home/jimmy/.gemini/antigravity-ide/brain/5bed2db9-36e1-48ae-9469-fa9be677fc21"
print("Base dir contents:", os.listdir(base_dir) if os.path.exists(base_dir) else "Base dir not found")
if os.path.exists(os.path.join(base_dir, ".system_generated")):
    print(".system_generated contents:", os.listdir(os.path.join(base_dir, ".system_generated")))
    print("steps contents:", os.listdir(os.path.join(base_dir, ".system_generated", "steps")) if os.path.exists(os.path.join(base_dir, ".system_generated", "steps")) else "steps not found")

# Let's find all content.md files under base_dir recursively
all_content_files = []
for root, dirs, files in os.walk(base_dir):
    for f in files:
        if f == "content.md":
            all_content_files.append(os.path.join(root, f))
print("Found content.md files:", all_content_files)

# Let's map by content or by step index? Or we can just read them and match by URL in the header!
files_map = {}
for path in all_content_files:
    with open(path, "r", encoding="utf-8") as f:
        first_few_lines = "".join([f.readline() for _ in range(10)])
    if "f1873061a82f4755b5d303c0427591c8" in first_few_lines:
        files_map["home.html"] = path
    elif "e9547a89d605427887a4ebd11a6f0d61" in first_few_lines:
        files_map["services.html"] = path
    elif "2aed16243f0048c0a875b27bea565687" in first_few_lines:
        files_map["about.html"] = path
    elif "eb1bb57b28a949b4beeda288a0ce5fe0" in first_few_lines:
        files_map["service_areas.html"] = path
    elif "8c9414b0f20e4424b1705b571cb8d3b2" in first_few_lines:
        files_map["contact.html"] = path
    elif "ab047698df114191930da810387ef9cf" in first_few_lines:
        files_map["logo.svg"] = path


out_dir = "/home/jimmy/Desktop/DEV/adleap-websites/lorenzo-hernedez-masonry/scratch/stitch_html"
os.makedirs(out_dir, exist_ok=True)


for name, src_path in files_map.items():
    if not os.path.exists(src_path):
        print(f"Source file {src_path} does not exist!")
        continue
    
    with open(src_path, "r", encoding="utf-8") as f:
        content = f.read()
    
    # Locate where the actual content starts (after the --- markdown metadata marker)
    # The file has:
    # Title: ...
    # ...
    # ---
    # content
    parts = content.split("---\n", 1)
    if len(parts) > 1:
        extracted = parts[1].strip()
    else:
        # Fallback to searching for <!DOCTYPE html> or <svg>
        extracted = content
        
    # Sometimes it might have a markdown code block wrap? Check if it has ```html or ```xml
    if extracted.startswith("```html"):
        extracted = extracted[7:]
    elif extracted.startswith("```xml"):
        extracted = extracted[6:]
    elif extracted.startswith("```svg"):
        extracted = extracted[6:]
    elif extracted.startswith("```"):
        extracted = extracted[3:]
        
    if extracted.endswith("```"):
        extracted = extracted[:-3]
        
    extracted = extracted.strip()
    
    out_path = os.path.join(out_dir, name)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(extracted)
    print(f"Extracted {name} to {out_path}")
