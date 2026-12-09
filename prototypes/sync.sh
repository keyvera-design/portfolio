#!/bin/sh
# Copy the shared prototype engine into each app folder (each folder is published on its own).
cd "$(dirname "$0")"
for app in loqal loqal-before styledrop; do cp shared/proto.css shared/proto.js "$app/"; done
