import subprocess
import os

def check_call(cmd):
    subprocess.check_call(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def export_clip(original_video: str, start_time: float, duration: float, output_dir: str, clip_id: str):
    """
    Exports a single clip in multiple dimensions, plus extracts a thumbnail at 25% duration.
    """
    os.makedirs(output_dir, exist_ok=True)
    
    formats = {
        "1080p_vertical": ["-vf", "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2"],
        "720p_vertical": ["-vf", "scale=720:1280:force_original_aspect_ratio=decrease,pad=720:1280:(ow-iw)/2:(oh-ih)/2"],
        "1080p_horizontal": ["-vf", "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2"],
        "720p_horizontal": ["-vf", "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2"],
    }
    
    results = {}
    for fmt_name, vf_args in formats.items():
        out_path = os.path.join(output_dir, f"{clip_id}_{fmt_name}.mp4")
        cmd = [
            "ffmpeg", "-y",
            "-ss", str(start_time),
            "-i", original_video,
            "-t", str(duration),
            "-c:v", "libx264", "-preset", "fast", "-crf", "23",
            "-c:a", "aac",
            *vf_args,
            out_path
        ]
        check_call(cmd)
        results[fmt_name] = out_path
        
    # Thumbnail at 25% duration
    thumb_time = start_time + (duration * 0.25)
    thumb_path = os.path.join(output_dir, f"{clip_id}_thumb.jpg")
    thumb_cmd = [
        "ffmpeg", "-y",
        "-ss", str(thumb_time),
        "-i", original_video,
        "-vframes", "1",
        "-q:v", "2",
        thumb_path
    ]
    check_call(thumb_cmd)
    results["thumbnail"] = thumb_path
    
    return results
