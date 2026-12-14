import sys, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
print([v for v in k.get_voices() if v.startswith("f")])
s, sr = k.create(sys.argv[1], voice="ff_siwis", speed=float(sys.argv[3]), lang="fr-fr")
sf.write(sys.argv[2], s, sr); print(len(s)/sr)
