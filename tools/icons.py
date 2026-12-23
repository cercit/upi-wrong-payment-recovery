"""Builds src/assets/icons.woff2: only the Material Symbols icons this app uses (the full font is 1 to 4 MB).

Run it after adding an icon:  python tools/icons.py
Icons by Google, Apache License 2.0: https://github.com/google/material-design-icons
"""
import pathlib
import re
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140 Safari/537.36'}

# every quoted word in the source that could be an icon name, checked against Google's own list
words = set()
for f in (ROOT / 'src').rglob('*.tsx'):
    words |= set(re.findall(r"""['"]([a-z][a-z0-9_]{1,40})['"]""", f.read_text(encoding='utf-8')))


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


known = {line.split()[0] for line in get(
    'https://raw.githubusercontent.com/google/material-design-icons/master/variablefont/'
    'MaterialSymbolsOutlined%5BFILL%2CGRAD%2Copsz%2Cwght%5D.codepoints').decode().splitlines() if line.strip()}
names = sorted(words & known - {'button', 'text', 'menu', 'none'})
css = get('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:FILL@0..1&icon_names=' + ','.join(names) + '&display=block').decode()
font = get(re.search(r'url\((https:[^)]+)\)', css).group(1))
out = ROOT / 'src/assets/icons.woff2'
out.parent.mkdir(exist_ok=True)
out.write_bytes(font)
print(len(names), 'icons,', round(len(font) / 1024, 1), 'KB:', ', '.join(names))
