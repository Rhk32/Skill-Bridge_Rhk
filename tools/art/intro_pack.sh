#!/bin/sh
# intro_pack.sh gradeddir wide|tall : the film of the bridge building itself, for every browser, and its first picture
set -e
out="$(dirname "$0")/../../prototype/art/intro-$2"
in="-framerate 30 -i $1/f%04d.png"
bt="-vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -an"
ffmpeg -v error -y $in $bt -c:v libvpx-vp9 -b:v 0 -crf 42 -row-mt 1 -cpu-used 2 "$out.webm"
ffmpeg -v error -y $in $bt -c:v libx264 -preset slow -crf 24 -movflags +faststart "$out.mp4"
ffmpeg -v error -y -i "$1/f0000.png" -quality 70 "$out.webp"
