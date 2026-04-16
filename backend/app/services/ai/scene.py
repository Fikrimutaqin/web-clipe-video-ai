from scenedetect import detect, ContentDetector

def detect_scenes(video_path: str, threshold: float = 27.0):
    """
    Detects scenes using PySceneDetect ContentDetector with specified threshold.
    Returns a list of dicts with scene start, end, and duration.
    """
    scene_list = detect(video_path, ContentDetector(threshold=threshold))
    
    scenes = []
    for i, scene in enumerate(scene_list):
        start_sec = scene[0].get_seconds()
        end_sec = scene[1].get_seconds()
        duration = end_sec - start_sec
        scenes.append({
            "scene_idx": i,
            "scene_start_sec": start_sec,
            "scene_end_sec": end_sec,
            "duration_sec": duration
        })
    return scenes
