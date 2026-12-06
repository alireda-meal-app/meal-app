#!/usr/bin/env python3
"""Build deploy/worker.js from the recovered bundle.

Source of truth: deployed.js (the bundle pulled back from Cloudflare, which
contains the server code inline). The editable UI pieces live outside it:
  app.html    -> the page HTML
  account.js  -> the account/login overlay script
  sw.js       -> the service worker
build.py re-embeds those three into deployed.js and writes deploy/worker.js.
"""
import json, sys
sys.path.insert(0, '/tmp/meal')
from jsread import grab

BASE = '/tmp/meal/deployed.js'
OUT = '/tmp/meal/deploy/worker.js'

def main():
    src = open(BASE, encoding='utf-8').read()
    pairs = [('var HTML = ', 'app.html'), ('var PWA_SW = ', 'sw.js'), ('var PWA_ACCOUNT_JS = ', 'account.js')]
    # replace from the end so earlier offsets stay valid
    edits = []
    for decl, path in pairs:
        _, s, e = grab(src, decl)
        edits.append((s, e, path))
    edits.sort(key=lambda t: -t[0])
    for s, e, path in edits:
        body = open('/tmp/meal/' + path, encoding='utf-8').read()
        src = src[:s] + json.dumps(body, ensure_ascii=True) + src[e:]
    open(OUT, 'w', encoding='utf-8').write(src)
    print('wrote', OUT, len(src), 'bytes')

if __name__ == '__main__':
    main()
