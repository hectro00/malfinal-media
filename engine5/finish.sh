set -e; mkdir -p out
I=$(ffmpeg -hide_banner -i audio/mix.wav -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}'); G=$(python3 -c "print(round(-14-($I),2))"); echo "LUFS $I gain $G"
ffmpeg -y -loglevel error -framerate 30 -i frames/f%04d.jpg -i audio/mix.wav -af "volume=${G}dB,alimiter=limit=0.84:level=false" -ar 48000 -c:v libx264 -preset veryfast -crf 23 -maxrate 7M -bufsize 14M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out/tmp.mp4 && mv out/tmp.mp4 out/final.mp4
ffmpeg -hide_banner -i out/final.mp4 -vf "freezedetect=n=0.002:d=0.5,blackdetect=d=0.2:pix_th=0.05" -af ebur128=peak=true -f null - 2>&1 | grep -E "freeze_start|black_start|^\s+I:|Peak:" | tail -8; ls -la out/final.mp4; ffprobe -v error -show_entries format=duration -of csv=p=0 out/final.mp4
ffmpeg -y -loglevel error -i out/final.mp4 -vf "fps=1,scale=180:320,tile=11x5" -frames:v 1 out/qa.jpg
