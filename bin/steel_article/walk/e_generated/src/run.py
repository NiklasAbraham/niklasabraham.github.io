"""on gpu133: joins film/s01..s11.mp4 with dissolves of half a second and the station names -> run.mp4"""
import subprocess, pathlib, imageio_ffmpeg
R = pathlib.Path(__file__).resolve().parents[1]; FF = imageio_ffmpeg.get_ffmpeg_exe(); L = 162 / 25; X = .5
N = ['Harbour and stockyard', 'Coke ovens', 'Sinter plant', 'Blast furnace', 'Cast house', 'Torpedo wagon', 'Converter', 'Ladle treatment', 'Continuous caster', 'Hot strip mill', 'Run-out table and coiler']
font = next(p for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf') if pathlib.Path(p).exists())
t = lambda s, x, y, size: f"drawtext=fontfile={font}:text='{s}':fontsize={size}:fontcolor=0x04204b:box=1:boxcolor=white@0.93:boxborderw=9:x={x}:y={y}"
f = [f"[{i}:v]{t(f'{i + 1}. {n}', 28, 'h-th-30', 26)},settb=1/25,fps=25[a{i}]" for i, n in enumerate(N)]; last = 'a0'
for i in range(1, 11): f.append(f"[{last}][a{i}]xfade=transition=fade:duration={X}:offset={i * (L - X):.3f}[b{i}]"); last = f'b{i}'
f.append(f"[{last}]{t('Computer-generated from a 3D model', 'w-tw-24', 'h-th-26', 15)}[o]")
subprocess.run([FF, '-y', '-loglevel', 'error', *sum((['-i', str(R / f'film/s{i + 1:02d}.mp4')] for i in range(11)), []), '-filter_complex', ';'.join(f), '-map', '[o]', '-c:v', 'libx264', '-threads', '4', '-preset', 'slow', '-crf', '27', '-maxrate', '1500k', '-bufsize', '3000k', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(R / 'run.mp4')], check=True)
