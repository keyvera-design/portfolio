#!/bin/sh
# Copy the shared prototype engine into each app folder (each folder is published on its own).
cd "$(dirname "$0")"
for app in loqal loqal-before loqal-next styledrop; do cp shared/proto.css shared/proto.js shared/device.css "$app/"; done
cp shared/device.css styledrop-feed/
# The site serves the two current prototypes at /proto/<app>/ for the case-study embeds.
# StyleDrop is served from the newer single-file prototype (styledrop-feed); the older one stays for reference.
# LOQAL is served from the improved copy (loqal-next); loqal/ keeps the original design.
mkdir -p ../public/proto
for pair in loqal-next:loqal styledrop-feed:styledrop; do src=${pair%%:*}; dst=${pair#*:}; rm -rf "../public/proto/$dst"; cp -R "$src" "../public/proto/$dst"; done
# the option previews in loqal-next are design notes, not part of the prototype
rm -f ../public/proto/loqal/options.html ../public/proto/loqal/banner-options.html ../public/proto/loqal/home-ideas.html
