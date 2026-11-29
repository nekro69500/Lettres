import os
src='src'; os.makedirs('dist',exist_ok=True)
h=open(f'{src}/index.html').read()
import json
banque=open(f'{src}/definitions.txt',encoding='utf-8').read()
dur=open(f'{src}/definitions_difficiles.txt',encoding='utf-8').read()
h=h.replace('/*CROISES*/','window.BANQUE_TEXTE='+json.dumps(banque,ensure_ascii=False)+';\nwindow.BANQUE_DUR='+json.dumps(dur,ensure_ascii=False)+';\n'+open(f'{src}/croises.js').read().replace('</script','<\\/script'))
h=h.replace('/*CONFIG*/','window.LETTRES_CONFIG='+open(f'{src}/config.json').read().strip()+';')
for tag,f in [('/*CSS*/','style.css'),('/*DICO*/','dico.js'),('/*MOTEUR*/','moteur.js'),('/*JEU*/','jeu.js')]:
    h=h.replace(tag, open(f'{src}/{f}').read().replace('</script','<\\/script'))
open('dist/index.html','w').write(h)
print('ok', len(h)//1024, 'Ko')
import shutil
shutil.copy('dist/index.html','android/Lettres/app/src/main/assets/index.html')
open('android/Lettres/app/src/main/assets/LISEZMOI.txt','w').write(
"Fichiers facultatifs a deposer ici (meme dossier que index.html) :\n"
"- fond-noel.jpg, fond-bois.jpg, fond-jardin.jpg, fond-mer.jpg, fond-provence.jpg, fond-nuit.jpg : images d'accueil (1080x1920)\n"
"- musique1.mp3 a musique8.mp3 : musiques douces jouees au hasard (activees dans Reglages)\n"
"- mots.txt : grande liste de mots (Francais-Gutenberg via C. Pallier), un mot par ligne, pour verifier les mots joues\n")
print('copie Android ok')
