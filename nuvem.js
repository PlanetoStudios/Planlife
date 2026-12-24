// Planlife - save na nuvem (Firebase: login Google + Firestore). Só liga quando o jogo está hospedado em https.
const FBC={apiKey:'AIzaSyCxQ9nVM4Sw9UcXoB6vzHy1YAnFqYhGjxk',authDomain:'planlife-game.firebaseapp.com',projectId:'planlife-game',storageBucket:'planlife-game.firebasestorage.app',messagingSenderId:'667139847166',appId:'1:667139847166:web:ef7c326032e984e47186af'};
const NUV={ok:location.protocol==='https:'&&self===top||location.hostname==='localhost',on:0,u:null,st:'',busy:0,keys:['slot0','slot1','slot2','album'],
 /* n = {uid, b:{chave:versão da nuvem que este celular conhece}, d:{chave:1 se mudou aqui}} */
 n:LS.get('nuvem',null)||{uid:null,b:{},d:{}},grava(){LS.set0('nuvem',this.n)},
 async liga(){if(!this.ok||this.on)return;try{for(const f of['app','auth','firestore'])await new Promise((r,x)=>{const s=document.createElement('script');s.src='firebase-'+f+'-compat.js';s.onload=r;s.onerror=x;document.head.append(s)});firebase.initializeApp(FBC);this.a=firebase.auth();this.f=firebase.firestore();this.a.languageCode='pt-BR';this.on=1;this.a.onAuthStateChanged(u=>{this.u=u;if(u){if(this.n.uid!==u.uid){this.n={uid:u.uid,b:{},d:{}};this.grava()}this.sinc()}this.pinta()})}catch(e){console.warn('nuvem',e)}this.pinta()},
 ref(k){return this.f.collection('saves').doc(this.u.uid).collection('dados').doc(k)},
 local(k){const v=LS.get(k,null);return v&&k==='album'&&!v.length?null:v},
 pinta(){const b=$('#nuv');if(!b)return;b.hidden=!this.on;b.innerHTML=ic(this.u?'ok':'galaxia',20)+'<span>'+(this.u?esc(this.st||'Salvo na nuvem'):'Entrar com Google')+'</span>'},
 estado(t){this.st=t;this.pinta()},
 toque(){if(!this.on)return;if(!this.u)return this.entra();modal('Save na nuvem',`<p>Você entrou como <b>${esc(this.u.displayName||'jogador')}</b>. Seus mundos e o Álbum são salvos sozinhos.</p><p>Pra continuar em outro celular, é só entrar com a mesma conta.</p>`,[['Sincronizar agora',1],['Sair da conta',2,'sec']],{close:1}).then(async r=>{if(r===1){await this.sinc(1)}else if(r===2){await this.sobe();await this.a.signOut();toast('Você saiu. Os mundos continuam neste celular.','ok')}})},
 async entra(){try{await this.a.signInWithPopup(new firebase.auth.GoogleAuthProvider());toast('Conectado! Sincronizando seus mundos...','ok')}catch(e){const c=e&&e.code||'';if(/popup-closed|cancelled/.test(c))return;console.warn(c);toast({'auth/unauthorized-domain':'Falta autorizar este endereço no Firebase (Authorized domains)','auth/operation-not-allowed':'Falta ativar o login Google no Firebase','auth/configuration-not-found':'Falta ativar o Authentication no Firebase','auth/popup-blocked':'O navegador bloqueou a janela do Google. Libere os pop-ups','auth/network-request-failed':'Sem internet agora'}[c]||'Não deu pra entrar. Tente abrir no Chrome','x')}},
 erro(e){const c=e&&e.code||'';console.warn('nuvem',c,e&&e.message);this.estado(c==='permission-denied'?'Regras do banco bloqueando':c==='not-found'||c==='failed-precondition'?'Banco ainda não criado':'Sem conexão com a nuvem')},
 pacote(k,v){const p={j:JSON.stringify(v),t:Date.now()};if(k!=='album'){p.nome=String(v.name||'').slice(0,20);p.fase=v.stage}return p},
 guarda(k,t){this.n.b[k]=t;delete this.n.d[k];this.grava()},
 /* sobe só se ninguém mudou a nuvem depois da versão que conhecemos; devolve false se houver conflito */
 async envia(k,forca){const v=this.local(k),apaga=v===null,ref=this.ref(k),b=this.n.b[k]||0,p=apaga?{apagado:true,t:Date.now()}:this.pacote(k,v);const m=this.n.d[k];const ok=await this.f.runTransaction(async T=>{const s=await T.get(ref),c=s.exists?s.data():null;if(!forca&&(c?c.t:0)!==b)return false;if(!c&&apaga)return true;T.set(ref,p);return true});if(ok){this.n.b[k]=p.t;if(this.n.d[k]===m)delete this.n.d[k];this.grava()}return ok},
 /* sobe o que mudou, sem baixar nada (usado durante o jogo) */
 async sobe(){if(!this.u||this.busy)return;const L=Object.keys(this.n.d);if(!L.length)return;this.busy=1;try{let cf=0;for(const k of L)if(!await this.envia(k))cf=1;this.estado(cf?'Há outra versão na nuvem':'Salvo na nuvem')}catch(e){this.erro(e)}this.busy=0},
 baixa(k,c){if(c.apagado){try{localStorage.removeItem('planlife-'+k)}catch(e){}}else LS.set0(k,JSON.parse(c.j));this.guarda(k,c.t)},
 /* confere tudo: baixa, sobe, junta os Álbuns e pergunta quando os dois lados mudaram */
 async sinc(aviso){if(!this.u||this.busy)return;this.busy=1;this.estado('Sincronizando...');const uid=this.u.uid;try{let novos=0;for(const k of this.keys){const s=await this.ref(k).get({source:'server'}),c=s.exists?s.data():null;if(!this.u||this.u.uid!==uid)break;const v=this.local(k),b=this.n.b[k]||0,mud=!!this.n.d[k]||!b&&v!==null,jog=S&&!S.sand&&k==='slot'+SLOT;
    if(!c){if(v!==null)await this.envia(k,1);continue}
    if(c.t===b){if(mud)await this.envia(k);continue}
    if(k==='album'){const A=c.apagado?[]:JSON.parse(c.j),vis=new Set,J=[...(v||[]),...A].filter(g=>{const q=JSON.stringify(g);return vis.has(q)?0:vis.add(q)}).slice(0,40);LS.set0(k,J);await this.envia(k,1);continue}
    if(jog){this.adia=1;continue}
    if(v!==null&&!c.apagado&&JSON.stringify(v)===c.j){this.guarda(k,c.t);continue}
    if(!mud||v===null&&!this.n.d[k]){this.baixa(k,c);novos++;continue}
    if(c.apagado&&v!==null){await this.envia(k,1);continue}
    if(v===null){this.baixa(k,c);novos++;continue}
    const n=JSON.parse(c.j),de=q=>`<b>${esc(q.name)}</b><br>${FASES[clamp(q.stage,-1,5)][0]} · ${Math.round((q.play||0)/60)} min jogados`;const r=await modal('Qual mundo você quer manter?',`<p>O espaço ${+k.slice(4)+1} tem um mundo diferente em cada lugar.</p><div class="opts"><div class="opt"><span><small>Neste celular</small>${de(v)}</span></div><div class="opt"><span><small>Na nuvem</small>${de(n)}</span></div></div><p class="nt">O outro será substituído.</p>`,[['Deste celular',1],['Da nuvem',2,'sec'],['Decidir depois',0,'sec']]);
    if(r===1)await this.envia(k,1);else if(r===2){this.baixa(k,c);novos++}else this.pend=1}
   this.estado(this.pend?'Falta escolher um mundo':'Salvo na nuvem');this.pend=0;if(novos){toast(novos>1?novos+' mundos chegaram da nuvem':'Um mundo chegou da nuvem','ok')}else if(aviso)toast('Tudo salvo na nuvem','ok');if(G.st===Menu&&!$('#menu').hidden)menuUI()}catch(e){this.erro(e);if(aviso)toast(this.st,'x')}this.busy=0}
};
LS.set0=LS.set;LS.set=function(k,v){LS.set0(k,v);if(NUV.keys.includes(k)&&NUV.n.uid){NUV.n.d[k]=(NUV.n.d[k]||0)+1;NUV.grava()}};
function apagaMundo(i){try{localStorage.removeItem('planlife-slot'+i)}catch(e){}if(NUV.n.uid){NUV.n.d['slot'+i]=(NUV.n.d['slot'+i]||0)+1;NUV.grava();NUV.sobe()}}
setInterval(()=>{if(!document.hidden)NUV.sobe()},60000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)setTimeout(()=>NUV.sobe(),0);else if(G.st===Menu)NUV.sinc()});
addEventListener('online',()=>NUV.sobe());addEventListener('load',()=>setTimeout(()=>NUV.liga(),600));
