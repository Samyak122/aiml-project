"""Rebuild a loadable .pth from the extracted folder (data.pkl, data/, version ...).
Usage: python tools/rezip_pth.py <extracted_folder> <output.pth>"""
import sys, os, zipfile
src, dst = os.path.abspath(sys.argv[1]), sys.argv[2]
with zipfile.ZipFile(dst, "w", zipfile.ZIP_STORED) as z:
    for root, _, files in os.walk(src):
        for f in sorted(files):
            full = os.path.join(root, f)
            zi = zipfile.ZipInfo(os.path.relpath(full, os.path.dirname(src)).replace(os.sep, "/"), (1980, 1, 1, 0, 0, 0))
            zi.compress_type = zipfile.ZIP_STORED
            with open(full, "rb") as fh:
                z.writestr(zi, fh.read())
print("written", dst)
