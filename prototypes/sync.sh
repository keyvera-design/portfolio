#!/bin/sh
# Copy the shared prototype engine into each app folder (each folder is published on its own).
cd "$(dirname "$0")"
for app in loqal loqal-before styledrop; do cp shared/proto.css shared/proto.js "$app/"; done
# The site serves the two current prototypes at /proto/<app>/ for the case-study embeds.
for app in loqal styledrop; do rm -rf "../public/proto/$app"; mkdir -p ../public/proto; cp -R "$app" "../public/proto/$app"; done
