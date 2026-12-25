#!/bin/sh
# sh film2v2/tools/strip.sh <view wide|site|phone> <out.jpg> <columns> <t> <t> ...   several moments on one sheet
v=$1; o=$2; n=$3; shift 3; d=$(dirname "$o")/_$$; mkdir -p "$d"; l=$(echo "$@" | tr ' ' ','); node film2v2/tools/still.mjs "$d" "$l" --view=$v | grep -v "\.jpg" ; i=0; for t in "$@"; do i=$((i+1)); f=$(printf "%s/%s-%06.2f.jpg" "$d" "$v" "$t"); mv "$f" "$d/$(printf %03d $i).jpg"; done
w=640; [ "$v" = phone ] && w=390; r=$(( (i + n - 1) / n )); ffmpeg -v error -y -i "$d/%03d.jpg" -vf "scale=$w:-1,tile=${n}x${r}:padding=6" -frames:v 1 "$o"; rm -r "$d"; echo "$o"
