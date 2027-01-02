# look.sh BFM/C09 [sec ...]: new master, 12 frames
k=$1; n=${k//\//_}; d=.cache/mm/$n; mkdir -p $d; tools/drive/drive.sh rclone copy gd:$k/renders/master_1080p60.mp4 $d; f=$d/master_1080p60.mp4
ffprobe -v error -show_entries stream=width,height,r_frame_rate:format=duration -of csv=p=0 $f | tr '\n' ' '; L=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f|cut -d. -f1)
for i in $(seq 12); do ffmpeg -v error -y -ss $((L*i/13)) -i $f -frames:v 1 -vf scale=640:-1 $d/f_$(printf %02d $i).png; done
montage $d/f_*.png -tile 4x -geometry +4+4 $d/m.png; echo $d/m.png
