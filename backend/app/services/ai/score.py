import librosa
import numpy as np
import re

POWER_WORDS = {"secret", "hack", "truth", "never", "only", "amazing", "stop", "don't", "wait", "wow"}

def calculate_speech_density(scene_start, scene_end, transcript, total_video_duration):
    scene_words = 0
    total_words = 0
    for seg in transcript:
        for w in seg["words"]:
            total_words += 1
            if scene_start <= w["start"] <= scene_end:
                scene_words += 1
                
    duration = scene_end - scene_start
    if duration <= 0: return 0
    
    scene_wps = scene_words / duration
    avg_wps = total_words / total_video_duration if total_video_duration > 0 else 0
    
    if avg_wps == 0: return 0
    score = min((scene_wps / avg_wps) * 20, 25) # Cap at 25 points
    return min(25, max(0, score))

def calculate_duration_score(duration):
    if 20 <= duration <= 90:
        return 20
    elif 15 <= duration < 20:
        return 15
    elif 90 < duration <= 120:
        return 10
    return 5

def calculate_keyword_score(scene_start, scene_end, transcript):
    score = 0
    scene_text = ""
    for seg in transcript:
        if scene_start <= seg["start"] <= scene_end or scene_start <= seg["end"] <= scene_end:
            scene_text += " " + seg["text"]
            
    scene_text_lower = scene_text.lower()
    
    # Power words +5 each, max 10
    power_matches = sum(1 for w in POWER_WORDS if f" {w} " in scene_text_lower)
    score += min(power_matches * 5, 10)
    
    if re.search(r'\d+', scene_text):
        score += 5
        
    if "?" in scene_text:
        score += 10
        
    return min(25, score)

def calculate_audio_energy(audio_path, scene_start, scene_end):
    try:
        # Avoid loading full audio if not necessary, only load the chunk
        y, sr = librosa.load(audio_path, sr=16000, offset=scene_start, duration=(scene_end - scene_start))
        rms = librosa.feature.rms(y=y)
        avg_energy = np.mean(rms)
        # Normalize energy somewhat (0.0 - 0.1 scale to 15 points)
        normalized = min(avg_energy / 0.1, 1.0)
        return normalized * 15
    except Exception:
        return 0

def score_scenes(scenes, transcript, audio_path, total_video_duration):
    """
    Scores each scene dynamically based on engagement factors and assigns 0-100 virality_score.
    """
    scored_scenes = []
    
    for scene in scenes:
        start = scene["scene_start_sec"]
        end = scene["scene_end_sec"]
        duration = scene["duration_sec"]
        
        c_speech = calculate_speech_density(start, end, transcript, total_video_duration)
        c_dur = calculate_duration_score(duration)
        c_keywords = calculate_keyword_score(start, end, transcript)
        c_energy = calculate_audio_energy(audio_path, start, end)
        
        # Hook bonus (in the first 20% of video)
        c_hook = 15 if (start / total_video_duration) <= 0.2 else 0
        
        total_score = c_speech + c_dur + c_keywords + c_energy + c_hook
        
        scene_data = dict(scene)
        scene_data["virality_score"] = round(min(100, max(0, total_score)))
        scored_scenes.append(scene_data)
        
    return scored_scenes
