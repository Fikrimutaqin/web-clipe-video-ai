import os
from faster_whisper import WhisperModel

def transcribe_audio(audio_path: str):
    """
    Transcribes audio using faster-whisper large-v2 model.
    Outputs a list of dictionaries containing text, start, end, and word-level timestamps.
    """
    device = "cuda" if os.environ.get("USE_GPU") == "1" else "cpu"
    # Using compute_type="int8" or "float16" depending on device limits
    compute_type = "float16" if device == "cuda" else "int8"
    
    model = WhisperModel("large-v2", device=device, compute_type=compute_type)
    
    segments, info = model.transcribe(audio_path, beam_size=5, word_timestamps=True)
    
    transcription = []
    for segment in segments:
        words = []
        for word in segment.words:
            words.append({
                "word": word.word,
                "start": word.start,
                "end": word.end,
                "probability": word.probability
            })
        transcription.append({
            "start": segment.start,
            "end": segment.end,
            "text": segment.text,
            "words": words
        })
    return transcription
