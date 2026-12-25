#!/bin/sh
# sh film2/tools/sheet.sh <view> <out.jpg> <cols> <t> <t> ...  stills side by side (three browsers at once)
v=$1; o=$2; n=$3; shift 3; d=shots/f2/sheet-$v; rm -rf "$d"; mkdir -p "$d"
i=0; A=; B=; C=; for t in "$@"; do case $((i%3)) in 0) A="$A,$t";; 1) B="$B,$t";; 2) C="$C,$t";; esac; i=$((i+1)); done
for L in $A $B $C; do node film2/tools/still.mjs "$d" "${L#,}" --view=$v | grep -v "ms$" & done; wait
w=960; [ "$v" = phone ] && w=390; args=; f=; k=0; for x in $(ls "$d"/*.jpg | sort); do args="$args -i $x"; f="$f[$k]scale=$w:-1[s$k];"; k=$((k+1)); done
r=0; s=; while [ $r -lt $k ]; do s="$s[s$r]"; r=$((r+1)); done
ffmpeg -v error -y $args -filter_complex "${f}${s}xstack=inputs=$k:grid=${n}x$(( (k+n-1)/n )):fill=white" "$o"; echo "$o"
