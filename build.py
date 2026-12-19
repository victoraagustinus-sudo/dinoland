from pathlib import Path
import base64
ROOT = Path(__file__).resolve().parent
s = (ROOT / 'src' / 'base-map.html').read_text()
def sub(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
def block(a,b,t):
 sub(s[s.index(a):s.index(b,s.index(a))],t)
css=(ROOT / 'src' / 'quest.css').read_text()
for name in ['scenes','dinos','picks']:
    css=css.replace('@'+name+'@','url(data:image/webp;base64,'+base64.b64encode((ROOT / 'assets' / (name+'.webp')).read_bytes()).decode()+')')
sub('</style>',css+'</style>')
block('<section id="play"', '<div class="footer">','''<section id="play" class="screen">
 <header class="qbar"><button id="back">⌂ Home</button><button id="song" aria-label="Music"></button><strong id="gameLabel"></strong><span id="tracker"><span id="roundLabel"></span> ★ <span id="sessionStars"></span></span></header>
 <div id="trail" aria-hidden="true"></div>
 <div id="guide"></div>
 <button id="hear" aria-label="Listen"><span id="question"></span> <svg viewBox="0 0 24 24" width="25" height="25"><path fill="currentColor" d="M2 9h5l6-5v16l-6-5H2z"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button>
 <div id="field"></div>
 <div id="response"><span id="note" role="status"></span><button id="forward"></button></div>
</section>
<section id="finished" class="screen">
 <div id="prize"><div id="friendReward"></div><h2 id="victory"></h2><div id="keepsake"></div><div id="earnedStars"></div>
 <p id="completionText"></p><button id="again">Play again</button> <button id="finishHome">Home</button></div>
</section>
''')
block('function feedback(context)', 'function previewSample()', '')
block('function playQuestion()', 'function speak(', '')
block(" mode='playOther';","const volumeKey=",(ROOT / 'src' / 'quest.js').read_text()+'\n')
sub("stopSpeech();questions=null;started=0;found=false;mode='map';","stopSpeech();questions=null;started=0;found=false;mode='map';$('field').replaceChildren();")
sub('if(musicMuted)stopMusic();','syncSong();if(musicMuted)stopMusic();')
sub(" const order=arrange(selected,[]);",""" // Rescue introduces one extra dinosaur at a time, with one easier revisit.
 const order=type==='count'?shuffle([[1,2,1,3,4,5],[1,2,3,2,4,5],[1,2,3,4,3,5]].filter(p=>!prior||p.some((n,i)=>n!==prior.order[i])))[0]:arrange(selected,[]);""")
output = ROOT / 'dist' / 'DinoLand.html'
output.parent.mkdir(parents=True, exist_ok=True)
output.write_text(s)
print(f'Build berhasil: {output}')
