# Headshot cut-out (owner: Anita). Step 1 of 2: writes tools/build/gideon-cutout.png;
# process-images.mjs then encodes it to site/public/images/gideon-cutout-960.webp.
# Usage: venv/bin/python -I cutout.py ../assets-raw/gideon-headshot.png build/gideon-cutout.png
# Crop box must match HEAD_CROP in process-images.mjs.
import sys
from rembg import remove, new_session
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else "isnet-general-use"
im = Image.open(src).convert("RGB").crop((120, 0, 1040, 1150))
res = remove(im, session=new_session(model), alpha_matting=True,
             alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=20,
             alpha_matting_erode_size=8)
res.save(out)
