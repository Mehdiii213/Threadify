# Vidéos TikTok de Threadify (hors site)

Ces fichiers ne font pas partie du site : ils servent à fabriquer des vidéos promotionnelles verticales (1080×1920).

- `scene.html` : les scènes animées. La fonction `render(t)` affiche l'image à l'instant `t`, sur une chronologie de 20 s.
- `render.js` : fabrique le MP4 sans voix (`node render.js sortie.mp4`), ou des captures (`node render.js cap 1.5,6.5`). Il utilise Playwright et ffmpeg ; `speed = 1.4` donne 14,3 s.
- `segs.py` / `say.py` : voix off de synthèse avec kokoro-onnx (voix `ff_siwis`). Modèles à télécharger depuis les releases GitHub `thewh1teagle/kokoro-onnx`, version `model-files-v1.0` : `kokoro-v1.0.onnx` et `voices-v1.0.bin`.
- `render-voice.js` : cale les scènes sur les phrases de la voix (dossier des fichiers audio : `TTS_DIR`).
