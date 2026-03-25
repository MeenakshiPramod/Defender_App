import av
import numpy as np
import os

def decode_audio(filepath):
    container = av.open(filepath)
    stream = next(s for s in container.streams if s.type == 'audio')
    
    # AST model works best with 16000Hz, but transformers automatically resamples if we pass a dict
    rate = stream.rate
    print(f"Decoded rate: {rate}")
    
    frames = []
    for frame in container.decode(stream):
        frames.append(frame.to_ndarray())
        
    if not frames:
        raise ValueError("No audio frames found")
        
    audio_array = np.concatenate(frames, axis=-1)
    
    # Convert stereo to mono
    if audio_array.ndim > 1 and audio_array.shape[0] > 1:
        audio_array = audio_array.mean(axis=0)
    elif audio_array.ndim > 1:
        audio_array = audio_array[0]
        
    # Scale from 16-bit PCM integer to Float32 if necessary (HF AST expects float32 from -1 to 1)
    if audio_array.dtype != np.float32:
        audio_array = audio_array.astype(np.float32) / 32768.0
        
    return {"array": audio_array, "sampling_rate": rate}

if __name__ == '__main__':
    # Let's create a dummy sound file to test this out
    pass
