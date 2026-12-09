#!/usr/bin/env bash
# Rebuild the live site into ../public (run from the source/ folder).
set -e
python3 build.py web
(cd dist-web && python3 -m http.server 8766 >/dev/null 2>&1 & echo $! > /tmp/lci_srv.pid)
sleep 1
python3 prerender.py
kill "$(cat /tmp/lci_srv.pid)" 2>/dev/null || true
cp build/og.jpg dist-web/og.jpg
rm -rf ../public && cp -r dist-web ../public
echo "public/ updated"
