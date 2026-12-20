#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
encode(){
  for width in 480 768 960 1600 2400; do
    quality=85
    if [ "$width" = 768 ]; then quality=80; fi
    cwebp -quiet -mt -sharp_yuv -q "$quality" -resize "$width" 0 "../Enhanced/$2-enhanced.png" -o "public/$1-$width.webp"
  done
}
encode bus school-bus
encode seats school-bus-interior
encode tanker water-tanker
encode van mobile-workshop
encode medical ambulance-interior
