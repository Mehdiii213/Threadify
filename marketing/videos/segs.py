import json, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
texts = ["Franchement… tu passes deux heures sur un seul carrousel ?",
 "Rédiger, découper, mettre en page…",
 "Et si ça prenait juste trente secondes ?",
 "Tu écris ton idée, tu cliques sur générer,",
 "et hop, ton carrousel est prêt à publier.",
 "Essaie gratuitement, sur Thrédifaï point èf èr."]
durs=[]
for i,t in enumerate(texts):
    s,sr=k.create(t,voice="ff_siwis",speed=1.0,lang="fr-fr")
    sf.write(f"seg{i}.wav",s,sr); durs.append(len(s)/sr)
json.dump(durs,open("durs.json","w")); print(durs)
