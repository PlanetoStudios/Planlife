// Planlife - trilha original: temas escritos em graus da escala, com acordes, baixo, arpejo, contracanto e percussão
// melodia: "grau,duração" em colcheias, um item por compasso; r = pausa
const MODE={maior:[0,2,4,5,7,9,11],menor:[0,2,3,5,7,8,10],dorico:[0,2,3,5,7,9,10],lidio:[0,2,4,6,7,9,11],mixo:[0,2,4,5,7,9,10],frigio:[0,1,3,5,7,8,10]};
const SONG={
 menu:{bpm:92,root:62,m:'lidio',A:[1,3,4,1],B:[6,2,4,5],mel:'flauta',ctr:'sino',arp:'harpa',bass:'macio',dr:'leve',
  a:['5,3 3,1 6,2 5,2','7,3 5,1 3,4','6,2 8,1 6,1 5,2 3,2','2,5 3,1 2,2'],b:['6,2 8,2 10,1 9,1 8,2','9,3 6,1 4,4','4,1 6,1 8,1 10,1 9,3 8,1','7,4 5,2 r,2']},
 farol:{bpm:84,root:62,m:'maior',A:[1,3,4,5],B:[6,4,2,5],mel:'cordas',ctr:'flauta',arp:'harpa',bass:'macio',dr:'marcha',
  a:['5,3 3,1 6,2 5,2','7,3 5,1 3,4','6,2 8,1 6,1 5,2 3,2','2,5 3,1 5,2'],b:['8,3 10,1 9,2 8,2','8,3 6,1 4,4','6,1 8,1 9,1 11,1 10,3 9,1','9,4 12,4']},
 gota:{bpm:66,root:57,m:'dorico',A:[1,4,1,7],B:[3,4,6,5],mel:'sino',ctr:'flauta',arp:'gotas',bass:'macio',dr:'',
  a:['5,3 r,1 7,2 8,2','6,5 r,3','5,2 4,1 3,1 5,4','2,5 r,3'],b:['7,3 8,1 10,4','9,2 8,2 6,4','8,3 6,1 5,2 3,2','4,3 2,1 5,4']},
 bicho:{bpm:108,root:55,m:'mixo',A:[1,1,7,4],B:[2,4,1,5],mel:'marimba',ctr:'flauta',arp:'pizz',bass:'pulo',dr:'mato',
  a:['1,1 3,1 5,2 r,1 6,1 5,2','3,1 5,1 8,2 7,1 5,1 r,2','7,1 7,1 5,1 4,1 2,2 4,2','6,2 5,1 4,1 3,3 r,1'],b:['6,2 6,1 8,1 9,2 8,2','8,1 6,1 4,2 r,1 5,1 6,2','5,1 8,1 10,2 9,1 8,1 5,2','7,1 5,1 7,1 9,1 8,3 r,1']},
 aldeia:{bpm:98,root:52,m:'menor',A:[1,6,7,1],B:[4,1,6,5],mel:'flauta',ctr:'marimba',arp:'pizz',bass:'pulo',dr:'tribo',
  a:['1,2 5,1 4,1 5,3 r,1','8,2 7,1 5,1 6,4','7,1 5,1 4,1 5,1 3,2 2,2','1,2 3,1 2,1 1,3 r,1'],b:['8,2 8,1 9,1 10,2 8,2','7,2 5,1 7,1 8,4','10,2 9,1 8,1 6,2 8,2','7,3 6,1 5,3 r,1']},
 nacoes:{bpm:116,root:50,m:'dorico',A:[1,7,4,1],B:[3,7,4,5],mel:'metal',ctr:'cordas',arp:'stac',bass:'marcha',dr:'marcha',
  a:['1,2 5,2 5,1 6,1 7,2','9,3 7,1 5,2 4,2','6,2 8,2 7,1 6,1 4,2','5,5 r,1 3,1 4,1'],b:['7,2 10,3 9,1 7,2','9,2 7,1 5,1 4,4','6,1 7,1 8,2 11,2 10,2','9,4 7,2 5,2']},
 cosmos:{bpm:76,root:53,m:'lidio',A:[1,2,6,3],B:[4,1,2,5],mel:'sintetico',ctr:'sino',arp:'orbita',bass:'macio',dr:'espaco',
  a:['5,4 7,2 8,2','9,5 6,3','8,2 7,2 5,1 3,3','7,6 r,2'],b:['11,3 10,1 8,4','7,2 8,2 10,4','9,3 8,1 6,2 4,2','5,4 9,4']},
 editor:{bpm:96,root:60,m:'maior',sw:.32,A:[1,6,2,5],B:[4,3,2,5],mel:'pizz',ctr:'marimba',arp:'dedo',bass:'passeio',dr:'escova',
  a:['3,1 5,1 6,1 5,1 r,1 3,1 1,2','3,1 5,1 8,1 6,1 5,2 r,2','4,1 6,1 9,1 8,1 r,1 6,1 4,2','5,2 7,1 6,1 5,1 2,1 r,2'],b:['8,2 6,1 8,1 10,2 8,2','7,2 5,1 7,1 9,3 r,1','6,1 8,1 9,1 6,1 4,2 5,1 6,1','7,1 9,1 r,1 11,1 9,2 r,2']},
 celula:{bpm:58,root:53,m:'maior',A:[1,4,6,4],B:[2,6,4,5],mel:'sino',ctr:'sintetico',arp:'gotas',bass:'macio',dr:'',
  a:['3,4 r,2 5,2','6,3 5,1 r,4','8,4 5,4','4,3 3,1 r,4'],b:['9,4 r,2 8,2','6,5 r,3','4,2 6,2 9,4','7,4 5,4']},
 teste:{bpm:118,root:57,m:'mixo',sw:.2,A:[1,7,4,1],B:[4,5,2,5],mel:'marimba',ctr:'pizz',arp:'dedo',bass:'pulo',dr:'mato',
  a:['5,1 r,1 5,1 6,1 8,2 6,2','7,1 9,1 7,1 5,1 4,4','6,1 r,1 6,1 8,1 9,2 8,2','5,2 3,1 5,1 1,3 r,1'],b:['8,2 9,1 8,1 6,2 4,2','9,2 11,1 9,1 7,4','6,1 4,1 6,1 8,1 9,1 8,1 6,2','7,3 9,1 12,3 r,1']},
 alem:{bpm:70,root:49,m:'lidio',A:[1,5,2,6],B:[4,1,7,3],mel:'cordas',ctr:'sino',arp:'orbita',bass:'macio',dr:'espaco',
  a:['8,3 9,1 12,4','11,2 9,2 7,4','9,3 6,1 4,4','6,2 8,2 10,4'],b:['11,4 13,2 11,2','12,3 10,1 8,4','9,2 7,2 11,4','10,5 7,3']},
 luta:{bpm:140,root:48,m:'frigio',A:[1,1,2,1],B:[6,7,1,2],mel:'metal',ctr:'cordas',arp:'stac',bass:'motor',dr:'guerra',
  a:['1,1 1,1 5,2 4,1 3,1 2,2','1,1 1,1 6,2 5,2 3,2','4,1 6,1 9,2 8,1 6,1 4,2','5,3 4,1 3,1 2,1 1,2'],b:['8,2 10,2 9,1 8,1 6,2','9,2 11,2 9,1 7,1 5,2','8,1 7,1 5,1 7,1 8,3 r,1','9,2 8,1 6,1 4,2 2,2']}
};
/* forma: i=intro, A/B=tema, C=tema com contracanto, q=respiro */
const FORM=['i','A','C','B','q','A','B','C'];
for(const k in SONG){const s=SONG[k];s.k=k;for(const p of['a','b'])s[p]=s[p].map(b=>{let t=0;return b.split(' ').map(n=>{const[d,l]=n.split(','),o={d:d==='r'?null:+d,l:+l,t};t+=o.l;return o})})}
let MB=null,mRev,musBar=0,musNext=0;
const deg=(s,d)=>{const m=MODE[s.m],i=d-1,o=Math.floor(i/7);return s.root+m[i-o*7]+12*o};
function musInit(){const n=AC.sampleRate*2.4|0,b=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const a=b.getChannelData(c);let lp=0;for(let i=0;i<n;i++){const t=i/n;lp+=((Math.random()*2-1)-lp)*(.55-.4*t);a[i]=lp*Math.pow(1-t,2.6)}}mRev=AC.createConvolver();mRev.buffer=b;const w=AC.createGain();w.gain.value=.5;mRev.connect(w);w.connect(mG)}
function music(k){if(musS===SONG[k])return;musS=SONG[k]||null;musBar=0;if(!AC)return;const t=AC.currentTime;if(MB){const o=MB;o.g.gain.cancelScheduledValues(t);o.g.gain.setValueAtTime(o.g.gain.value,t);o.g.gain.linearRampToValueAtTime(0,t+1.1);setTimeout(()=>{o.g.disconnect();o.r.disconnect()},1500);MB=null}}
function mkBus(){const g=AC.createGain(),r=AC.createGain();g.gain.setValueAtTime(0,AC.currentTime);g.gain.linearRampToValueAtTime(1,AC.currentTime+.9);g.connect(mG);r.gain.value=1;r.connect(mRev);const s=AC.createGain();s.connect(g);s.connect(r);const rg=AC.createGain();return{g,r,s,rg}}
function musTick(){if(!musS||!AC||AC.state!=='running'||CFG.mus<.02)return;if(!MB){MB=mkBus();musNext=AC.currentTime+.12}const e=30/musS.bpm;if(musNext<AC.currentTime-.05)musNext=AC.currentTime+.05;while(musNext<AC.currentTime+.9){playBar(musS,musBar++,musNext,e);musNext+=e*8}}
/* um instrumento = envelope + osciladores; rev = quanto vai pra reverberação */
function vox(f,t,d,v,o){const g=AC.createGain(),A=o.a||.008,R=o.r||.12;let out=g;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+A);if(o.dec)g.gain.exponentialRampToValueAtTime(.0006,t+A+o.dec);else{g.gain.setTargetAtTime(v*(o.s||.75),t+A,.12);g.gain.setTargetAtTime(0,t+Math.max(A,d),R/3)}const end=t+(o.dec?A+o.dec:d+R*1.6)+.05;let inp=g;if(o.lp){const q=AC.createBiquadFilter();q.type='lowpass';q.Q.value=o.q||.7;q.frequency.setValueAtTime(Math.min(o.lp*(o.lp2||1),14000),t);if(o.lp2)q.frequency.exponentialRampToValueAtTime(Math.max(80,o.lp),t+(o.ft||.2));q.connect(g);inp=q}
 for(const[type,mul,amp,det]of o.o){const x=AC.createOscillator();x.type=type;x.frequency.setValueAtTime(f*mul,t);if(det)x.detune.value=det;if(o.vib){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.vib;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*mul*.006,t+.35);l.connect(lg);lg.connect(x.frequency);l.start(t);l.stop(end)}if(amp===1)x.connect(inp);else{const ag=AC.createGain();ag.gain.value=amp;if(o.od){ag.gain.setValueAtTime(amp,t);ag.gain.exponentialRampToValueAtTime(amp*.02,t+o.od)}x.connect(ag);ag.connect(inp)}x.start(t);x.stop(end)}
 if(o.pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=o.pan;g.connect(p);out=p}out.connect(MB.g);if(o.rev){const r=AC.createGain();r.gain.value=o.rev;out.connect(r);r.connect(MB.r)}}
const INS={
 flauta:{a:.05,r:.2,s:.8,vib:5.1,o:[['sine',1,1],['triangle',2,.12],['sine',3,.04]],rev:.55,v:.21},
 sino:{dec:2.2,od:.7,o:[['sine',1,1],['sine',2.76,.35],['sine',5.4,.14]],rev:.8,v:.13,pan:.25},
 harpa:{dec:1.3,lp:1500,lp2:3,ft:.25,o:[['triangle',1,1],['sine',2,.25]],rev:.5,v:.13,pan:-.25},
 gotas:{dec:.55,od:.12,o:[['sine',1,1],['sine',3.9,.3]],rev:.9,v:.1,pan:.35},
 marimba:{dec:.6,od:.09,o:[['sine',1,1],['sine',3.93,.4],['sine',9.2,.1]],rev:.3,v:.27},
 pizz:{dec:.36,lp:900,lp2:4,ft:.08,o:[['sawtooth',1,.6],['triangle',1,.8]],rev:.35,v:.2,pan:-.15},
 dedo:{dec:.16,lp:1400,lp2:2,ft:.05,o:[['triangle',1,1]],rev:.3,v:.13,pan:.3},
 cordas:{a:.13,r:.4,s:.9,vib:5.4,lp:2300,o:[['sawtooth',1,.4,-7],['sawtooth',1,.4,7],['triangle',1,.4]],rev:.6,v:.14},
 stac:{dec:.24,lp:1200,lp2:2.4,ft:.1,o:[['sawtooth',1,.5,-6],['sawtooth',1,.5,6]],rev:.35,v:.12,pan:-.3},
 metal:{a:.035,r:.16,s:.7,lp:1300,lp2:2.1,ft:.3,vib:4.6,o:[['sawtooth',1,.5,-4],['sawtooth',1,.4,5],['square',.5,.12]],rev:.42,v:.17},
 sintetico:{a:.07,r:.6,s:.8,vib:4.2,lp:1900,o:[['triangle',1,.8],['sawtooth',1,.16,9],['sine',.5,.3]],rev:.85,v:.19},
 orbita:{dec:.5,lp:1000,lp2:2.6,ft:.3,q:4,o:[['square',1,.3],['triangle',1,.6]],rev:.75,v:.085,pan:.4},
 baixo:{a:.012,r:.1,s:.7,lp:480,lp2:2.2,ft:.12,o:[['triangle',1,1],['sine',.5,.5],['sawtooth',1,.14]],v:.3},
 cama:{a:.7,r:1.4,s:1,lp:850,o:[['sawtooth',1,.32,-9],['sawtooth',1,.32,8],['sine',1,.5]],rev:.7,v:.05}
};
const ins=(n,m,t,d,k=1)=>{const o=INS[n];vox(mf(m),t,d,o.v*k,o)};
const DR={bumbo:(t,v)=>{tone(120,t,.2,'sine',.55*v,MB.g,40)},caixa:(t,v)=>{noiseHit(t,.13,1900,.34*v,MB.g);noiseHit(t,.13,1900,.12*v,MB.r);tone(210,t,.09,'triangle',.16*v,MB.g,130)},chimbal:(t,v)=>noiseHit(t,.045,8200,.13*v,MB.g),ganza:(t,v)=>noiseHit(t,.07,5600,.12*v,MB.g),tom:(t,v)=>{tone(150,t,.3,'sine',.42*v,MB.g,82);noiseHit(t,.04,700,.1*v,MB.g)},tomg:(t,v)=>{tone(98,t,.42,'sine',.55*v,MB.g,52);noiseHit(t,.05,400,.1*v,MB.r)},clave:(t,v)=>tone(1850,t,.05,'sine',.12*v,MB.g,1700),escova:(t,v)=>noiseHit(t,.16,3600,.085*v,MB.g),tique:(t,v)=>{noiseHit(t,.03,6500,.07*v,MB.r);tone(2400,t,.05,'sine',.03*v,MB.r,2100)}};
/* 16 passos por compasso; número = força */
const PAT={leve:{bumbo:'5.......4.....2.',ganza:'2.1.3.1.2.1.3.12',tique:'....3.......3...'},mato:{bumbo:'6.....3.5.......',ganza:'4.224.224.224.22',clave:'4..4..4...4.4...',tom:'......3....3..42'},tribo:{tomg:'7.....5.6..4....',tom:'..3.4..3..3.4.33',ganza:'3.2.4.2.3.2.4.2.',clave:'....3.......3..2'},marcha:{bumbo:'6...3...6...3...',caixa:'..2.4.22..2.4222',chimbal:'3.2.3.2.3.2.3.2.'},espaco:{bumbo:'4.........3.....',tique:'..3...2..3....2.',ganza:'....2.......2...'},escova:{bumbo:'4.......3..2....',escova:'2.2.5.2.2.2.5.23',clave:'......2.....2...'},guerra:{bumbo:'7..5..5.7..5..4.',tomg:'6..4..4.....4.66',caixa:'....6..2....6.33',chimbal:'3232323232323232'}};
const swg=(s,i)=>i%2?(s.sw||0):0;
function playBar(s,n,t0,e){const sec=FORM[(n>>2)%FORM.length],b=n&3,B=sec==='B',ch=(B?s.B:s.A)[b],q=sec==='q',intro=sec==='i',root=deg(s,ch)-24;const T=i=>t0+(i+swg(s,i))*e;const tri=[ch,ch+2,ch+4,ch+6];
 tri.forEach((d,i)=>{let m=deg(s,d)-12;while(m>s.root+7)m-=12;if(i<3||s.k!=='luta')ins('cama',m,t0,e*7.6,i===3?.7:1)});
 /* baixo */
 if(!(intro&&b<2)){const bs=n=>root+(n===8?12:n===5?7:n===3?deg(s,ch+2)-deg(s,ch):0),P={macio:[[0,5,1],[6,2,5]],pulo:[[0,2,1],[3,1,1],[4,1,5],[6,2,8]],marcha:[[0,1.5,1],[2,1,1],[4,1.5,5],[6,1,1],[7,1,8]],passeio:[[0,1.7,1],[2,1.7,3],[4,1.7,5],[6,1.7,8]],motor:[[0,.8,1],[1,.8,1],[2,.8,8],[3,.8,1],[4,.8,1],[5,.8,8],[6,.8,5],[7,.8,1]]}[q?'macio':s.bass];for(const[i,l,d]of P)ins('baixo',bs(d),T(i),e*l,i?.8:1)}
 /* arpejo */
 const up=[0,2,1,3,2,1,3,2],ar=s.arp==='orbita'||s.arp==='harpa'||s.arp==='gotas';for(let i=0;i<8;i++){if(s.arp==='gotas'&&hash3(n,i,1,3)<.45)continue;if(!ar&&(q||!'10110110'[i|0]*1))continue;const d=tri[up[(i+b)%8]];ins(s.arp,deg(s,d)+(ar&&i>3?12:0),T(i),e,.75+(i%4===0?.3:0)*(q?.7:1))}
 /* melodia e contracanto */
 if(!intro){const L=(B?s.b:s.a)[b],alt=(n>>5)&1,lead=q?s.ctr:alt&&sec==='A'?s.ctr:s.mel;for(const x of L){if(x.d===null)continue;let d=x.d;if(q&&x.l<2)continue;ins(lead,deg(s,d)+(lead==='sino'||lead==='marimba'||lead==='pizz'?12:0),T(x.t)+rnd(.006),e*x.l*.94,(x.t%4===0?1:.86)*(q?.8:1));if(sec==='C'&&x.l>1)ins(s.ctr,deg(s,d-2)+(s.ctr==='sino'?12:0),T(x.t)+.012,e*x.l*.9,.5)}if(sec==='B'&&b===3)[0,1,2,3].forEach(i=>ins('harpa',deg(s,ch+7+i*2),T(4+i),e,.7))}else if(b>1)ins(s.ctr,deg(s,ch+(b===2?4:7)),T(4),e*3,.6);
 /* percussão */
 const D=PAT[s.dr];if(D&&!q)for(const k in D){if(intro&&(k==='caixa'||k==='bumbo'||b<1))continue;const p=D[k];for(let i=0;i<16;i++){const v=+p[i];if(v)DR[k](t0+(i/2+(i%4===2?swg(s,1):0))*e+rnd(.004),v/7*rnd(.88,1.08))}}
 if(D&&b===3&&(sec==='C'||sec==='q'))for(let i=0;i<5;i++)DR[i%2?'tom':s.dr==='escova'||s.dr==='espaco'?'ganza':'tomg'](t0+(5.5+i*.5)*e,.35+i*.1)}
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
