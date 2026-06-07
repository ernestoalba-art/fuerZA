// ═══════════════════════════════════════════════════════════════
// FuerZA v1.0 — app.js
// ═══════════════════════════════════════════════════════════════

const EJ={
  'press-banca':{n:'Press de banca',g:'pecho',t:'principal',r:'6–10',s:'1–2',d:'3–5 min',p:0.75,nota:'Espalda neutra. Descenso 3 seg.'},
  'aperturas':{n:'Aperturas mancuernas',g:'pecho',t:'pre',r:'10–12',s:'1',d:'10 seg',p:0.40,nota:'Pre-agotar pectoral.'},
  'press-inclinado':{n:'Press inclinado',g:'pecho',t:'principal',r:'6–10',s:'1',d:'3–5 min',p:0.65,nota:'Ángulo 30°. Foco pectoral superior.'},
  'jalones':{n:'Jalones polea alta',g:'espalda',t:'principal',r:'6–10',s:'1–2',d:'3–5 min',p:0.70,nota:'Codos hacia caderas. Barra al esternón.'},
  'remo-barra':{n:'Remo con barra',g:'espalda',t:'principal',r:'6–10',s:'1–2',d:'3–5 min',p:0.70,nota:'Torso 45°. Barra al ombligo.'},
  'dominadas':{n:'Dominadas',g:'espalda',t:'principal',r:'6–10',s:'1–2',d:'3–5 min',p:null,nota:'Sin impulso. Rango completo.'},
  'pullover':{n:'Pullover mancuerna',g:'espalda',t:'pre',r:'10–12',s:'1',d:'10 seg',p:0.35,nota:'Pre-agotar dorsal.'},
  'sentadilla':{n:'Sentadilla con barra',g:'piernas',t:'principal',r:'6–10',s:'1–2',d:'5 min',p:0.75,nota:'Bajo el paralelo. Rodillas alineadas.'},
  'prensa':{n:'Prensa de piernas',g:'piernas',t:'compuesto',r:'8–12',s:'1–2',d:'4–5 min',p:1.10,nota:'Pies altos para más glúteo.'},
  'ext-cuad':{n:'Extensiones cuádriceps',g:'piernas',t:'pre',r:'10–12',s:'1',d:'10 seg',p:0.45,nota:'Pre-agotar antes del compuesto.'},
  'sent-bulg':{n:'Sentadilla búlgara',g:'piernas',t:'principal',r:'8–12',s:'1–2',d:'4 min',p:0.40,nota:'Pie trasero elevado.'},
  'curl-biceps':{n:'Curl de bíceps',g:'biceps',t:'principal',r:'6–10',s:'1',d:'3 min',p:0.55,nota:'Codos pegados. Sin balanceo.'},
  'curl-concentrado':{n:'Curl concentrado',g:'biceps',t:'pre',r:'8–12',s:'1',d:'inmediato',p:0.30,nota:'Aísla el bíceps.'},
  'fondos':{n:'Fondos en paralelas',g:'triceps',t:'principal',r:'6–10',s:'1',d:'3 min',p:null,nota:'Torso inclinado. Codos hacia atrás.'},
  'ext-triceps':{n:'Extensión tríceps polea',g:'triceps',t:'principal',r:'8–12',s:'1',d:'3 min',p:0.40,nota:'Codos pegados. Extensión completa.'},
  'press-militar':{n:'Press militar mancuernas',g:'hombros',t:'principal',r:'6–10',s:'1',d:'3–4 min',p:0.50,nota:'Agarre neutro. Menos estrés en hombro.'},
  'elev-lat':{n:'Elevaciones laterales',g:'hombros',t:'pre',r:'10–12',s:'1',d:'10 seg',p:0.20,nota:'Sin impulso. Hasta la altura del hombro.'},
  'pm-rumano':{n:'Peso muerto rumano',g:'espalda',t:'compuesto',r:'6–10',s:'1',d:'4–5 min',p:0.80,nota:'Espalda neutra siempre.'},
  'gemelos':{n:'Elevaciones de talones',g:'piernas',t:'principal',r:'12–15',s:'1–2',d:'2–3 min',p:0.60,nota:'Rango completo.'},
};

const MUSCULO_GRUPOS={
  'press-banca':{pri:['pectoral'],sec:['triceps','deltoides'],est:['core']},
  'aperturas':{pri:['pectoral'],sec:['deltoides'],est:['biceps']},
  'press-inclinado':{pri:['pectoral'],sec:['deltoides','triceps'],est:['core']},
  'jalones':{pri:['dorsal'],sec:['biceps','romboides'],est:['core']},
  'remo-barra':{pri:['dorsal','romboides'],sec:['biceps','trapecio'],est:['lumbar']},
  'dominadas':{pri:['dorsal'],sec:['biceps'],est:['core']},
  'pullover':{pri:['dorsal'],sec:['serrato'],est:['triceps']},
  'sentadilla':{pri:['cuadriceps','gluteos'],sec:['isquios','core'],est:['gemelos','lumbar']},
  'prensa':{pri:['cuadriceps','gluteos'],sec:['isquios'],est:['gemelos']},
  'ext-cuad':{pri:['cuadriceps'],sec:[],est:[]},
  'sent-bulg':{pri:['cuadriceps','gluteos'],sec:['isquios'],est:['core']},
  'curl-biceps':{pri:['biceps'],sec:['braquial'],est:['antebrazo']},
  'curl-concentrado':{pri:['biceps'],sec:[],est:[]},
  'fondos':{pri:['triceps'],sec:['pectoral','deltoides'],est:['core']},
  'ext-triceps':{pri:['triceps'],sec:[],est:[]},
  'press-militar':{pri:['deltoides'],sec:['triceps','trapecio'],est:['core']},
  'elev-lat':{pri:['deltoides'],sec:['trapecio'],est:['core']},
  'pm-rumano':{pri:['isquios','gluteos'],sec:['lumbar'],est:['core','cuadriceps']},
  'gemelos':{pri:['gemelos','soleo'],sec:[],est:[]},
};

const PROTOCOLOS={
  hd:{nombre:'Heavy Duty',color:'#00D4FF',desc:'Alta intensidad, bajo volumen.',autor:'Mike Mentzer',chips:['1 serie al fallo','48–96h descanso','Pre-agotamiento'],
    niveles:{
      principiante:{splits:[
        {dia:'Sesión A',desc:'Pecho + Espalda',ejs:[{id:'aperturas',b:'bPRE',s:'1',r:'10–12 fallo'},{id:'press-banca',b:'bHD',s:'1',r:'6–10 fallo'},{id:'jalones',b:'bHD',s:'1',r:'8–12 fallo'}]},
        {dia:'Sesión B',desc:'Piernas + Hombros',ejs:[{id:'ext-cuad',b:'bPRE',s:'1',r:'10–12 fallo'},{id:'sentadilla',b:'bHD',s:'1',r:'6–10 fallo'},{id:'elev-lat',b:'bPRE',s:'1',r:'12–15 fallo'},{id:'press-militar',b:'bHD',s:'1',r:'8–12 fallo'}]},
      ]},
      intermedio:{splits:[
        {dia:'Sesión A',desc:'Pecho + Espalda',ejs:[{id:'aperturas',b:'bPRE',s:'1',r:'10–12 fallo'},{id:'press-banca',b:'bHD',s:'1–2',r:'6–10 fallo'},{id:'pullover',b:'bPRE',s:'1',r:'10–12 fallo'},{id:'jalones',b:'bHD',s:'1–2',r:'8–12 fallo'}]},
        {dia:'Sesión B',desc:'Piernas + Gemelos',ejs:[{id:'ext-cuad',b:'bPRE',s:'1',r:'10–12 fallo'},{id:'sentadilla',b:'bHD',s:'1–2',r:'6–10 fallo'},{id:'pm-rumano',b:'bCOMP',s:'1',r:'6–8 fallo'},{id:'gemelos',b:'bHD',s:'1–2',r:'12–15 fallo'}]},
        {dia:'Sesión C',desc:'Hombros + Brazos',ejs:[{id:'elev-lat',b:'bPRE',s:'1',r:'12–15 fallo'},{id:'press-militar',b:'bHD',s:'1',r:'8–12 fallo'},{id:'curl-biceps',b:'bHD',s:'1',r:'8–12 fallo'},{id:'ext-triceps',b:'bHD',s:'1',r:'8–12 fallo'}]},
      ]},
      avanzado:{splits:[
        {dia:'Sesión A',desc:'Pecho + Espalda',ejs:[{id:'aperturas',b:'bPRE',s:'1',r:'10–12'},{id:'press-banca',b:'bHD',s:'2',r:'6–8 fallo'},{id:'press-inclinado',b:'bHD',s:'1',r:'6–10 fallo'},{id:'pullover',b:'bPRE',s:'1',r:'10–12'},{id:'jalones',b:'bHD',s:'2',r:'6–10 fallo'},{id:'remo-barra',b:'bHD',s:'1',r:'6–8 fallo'}]},
        {dia:'Sesión B',desc:'Piernas completo',ejs:[{id:'ext-cuad',b:'bPRE',s:'1',r:'10–12'},{id:'sentadilla',b:'bHD',s:'2',r:'6–8 fallo'},{id:'sent-bulg',b:'bHD',s:'1',r:'10–12 fallo'},{id:'pm-rumano',b:'bCOMP',s:'1',r:'6–8 fallo'},{id:'gemelos',b:'bHD',s:'2',r:'12–15 fallo'}]},
        {dia:'Sesión C',desc:'Hombros + Brazos',ejs:[{id:'elev-lat',b:'bPRE',s:'2',r:'12–15'},{id:'press-militar',b:'bHD',s:'2',r:'6–10 fallo'},{id:'curl-biceps',b:'bHD',s:'2',r:'6–10 fallo'},{id:'fondos',b:'bHD',s:'1',r:'6–10 fallo'}]},
      ]},
    }
  },
  fivex5:{nombre:'5×5',color:'#4A9EFF',desc:'Fuerza progresiva. Carga incremental.',autor:'Bill Starr',chips:['5 series × 5 reps','+2.5 kg/sesión','3 días/semana'],
    niveles:{
      principiante:{splits:[
        {dia:'Sesión A',desc:'Squat + Press + Row',ejs:[{id:'sentadilla',b:'b5x5',s:'3',r:'5'},{id:'press-banca',b:'b5x5',s:'3',r:'5'},{id:'remo-barra',b:'b5x5',s:'3',r:'5'}]},
        {dia:'Sesión B',desc:'Squat + Militar + Dead',ejs:[{id:'sentadilla',b:'b5x5',s:'3',r:'5'},{id:'press-militar',b:'b5x5',s:'3',r:'5'},{id:'pm-rumano',b:'b5x5',s:'1',r:'5'}]},
      ]},
      intermedio:{splits:[
        {dia:'Sesión A',desc:'Squat + Bench + Row',ejs:[{id:'sentadilla',b:'b5x5',s:'5',r:'5'},{id:'press-banca',b:'b5x5',s:'5',r:'5'},{id:'remo-barra',b:'b5x5',s:'5',r:'5'}]},
        {dia:'Sesión B',desc:'Squat + OHP + Deadlift',ejs:[{id:'sentadilla',b:'b5x5',s:'5',r:'5'},{id:'press-militar',b:'b5x5',s:'5',r:'5'},{id:'pm-rumano',b:'b5x5',s:'1',r:'5'}]},
      ]},
      avanzado:{splits:[
        {dia:'Día A',desc:'Squat + Bench + Row + Dead',ejs:[{id:'sentadilla',b:'b5x5',s:'5',r:'5'},{id:'press-banca',b:'b5x5',s:'5',r:'5'},{id:'remo-barra',b:'b5x5',s:'5',r:'5'},{id:'pm-rumano',b:'b5x5',s:'1',r:'5'}]},
        {dia:'Día B',desc:'Squat + OHP + Accesorios',ejs:[{id:'sentadilla',b:'b5x5',s:'5',r:'5'},{id:'press-militar',b:'b5x5',s:'5',r:'5'},{id:'jalones',b:'b5x5',s:'3',r:'8'},{id:'curl-biceps',b:'b5x5',s:'3',r:'8'}]},
      ]},
    }
  },
  hit:{nombre:'HIT',color:'#FF4455',desc:'High Intensity Training. Sesiones cortas.',autor:'Arthur Jones',chips:['2 días/semana','30–40 min','72h+ descanso'],
    niveles:{
      principiante:{splits:[{dia:'Full Body',desc:'2× por semana',ejs:[{id:'sentadilla',b:'bHIT',s:'1',r:'8–12 fallo'},{id:'press-banca',b:'bHIT',s:'1',r:'8–12 fallo'},{id:'remo-barra',b:'bHIT',s:'1',r:'8–12 fallo'},{id:'press-militar',b:'bHIT',s:'1',r:'10–12 fallo'},{id:'curl-biceps',b:'bHIT',s:'1',r:'10–12 fallo'}]}]},
      intermedio:{splits:[
        {dia:'Sesión A',desc:'Full body alta intensidad',ejs:[{id:'sentadilla',b:'bHIT',s:'1',r:'6–10 fallo'},{id:'pm-rumano',b:'bHIT',s:'1',r:'6–8 fallo'},{id:'press-banca',b:'bHIT',s:'1',r:'6–10 fallo'},{id:'remo-barra',b:'bHIT',s:'1',r:'6–10 fallo'},{id:'press-militar',b:'bHIT',s:'1',r:'8–12 fallo'}]},
        {dia:'Sesión B',desc:'Full body variante',ejs:[{id:'sent-bulg',b:'bHIT',s:'1',r:'10–12 fallo'},{id:'press-inclinado',b:'bHIT',s:'1',r:'8–12 fallo'},{id:'jalones',b:'bHIT',s:'1',r:'8–12 fallo'},{id:'elev-lat',b:'bHIT',s:'1',r:'12–15 fallo'},{id:'fondos',b:'bHIT',s:'1',r:'8–12 fallo'}]},
      ]},
      avanzado:{splits:[
        {dia:'Sesión A',desc:'Lower + Push',ejs:[{id:'sentadilla',b:'bHIT',s:'2',r:'6–8 fallo'},{id:'pm-rumano',b:'bHIT',s:'1',r:'5–6 fallo'},{id:'press-banca',b:'bHIT',s:'2',r:'6–8 fallo'},{id:'press-militar',b:'bHIT',s:'1',r:'8–10 fallo'},{id:'fondos',b:'bHIT',s:'1',r:'8–10 fallo'}]},
        {dia:'Sesión B',desc:'Pull + Arms',ejs:[{id:'pm-rumano',b:'bHIT',s:'2',r:'5 fallo'},{id:'remo-barra',b:'bHIT',s:'2',r:'6–8 fallo'},{id:'jalones',b:'bHIT',s:'2',r:'8–10 fallo'},{id:'curl-biceps',b:'bHIT',s:'2',r:'8–10 fallo'},{id:'elev-lat',b:'bHIT',s:'1',r:'12–15 fallo'}]},
      ]},
    }
  },
  ppl:{nombre:'PPL',color:'#C77DFF',desc:'Push/Pull/Legs. Máximo volumen.',autor:'Bodybuilding clásico',chips:['6 días/semana','Alta frecuencia','24–48h descanso'],
    niveles:{
      principiante:{splits:[
        {dia:'Push',desc:'Pecho + Hombros + Tríceps',ejs:[{id:'press-banca',b:'bPPL',s:'3',r:'8–12'},{id:'press-inclinado',b:'bPPL',s:'3',r:'10–12'},{id:'press-militar',b:'bPPL',s:'3',r:'10–12'},{id:'elev-lat',b:'bPPL',s:'3',r:'12–15'},{id:'ext-triceps',b:'bPPL',s:'3',r:'10–12'}]},
        {dia:'Pull',desc:'Espalda + Bíceps',ejs:[{id:'jalones',b:'bPPL',s:'3',r:'8–12'},{id:'remo-barra',b:'bPPL',s:'3',r:'8–12'},{id:'curl-biceps',b:'bPPL',s:'3',r:'10–12'}]},
        {dia:'Legs',desc:'Piernas completo',ejs:[{id:'sentadilla',b:'bPPL',s:'4',r:'8–12'},{id:'sent-bulg',b:'bPPL',s:'3',r:'10–12'},{id:'ext-cuad',b:'bPPL',s:'3',r:'12–15'},{id:'gemelos',b:'bPPL',s:'3',r:'12–15'}]},
      ]},
      intermedio:{splits:[
        {dia:'Push',desc:'Pecho + Hombros + Tríceps',ejs:[{id:'press-banca',b:'bPPL',s:'4',r:'6–10'},{id:'press-inclinado',b:'bPPL',s:'3',r:'8–12'},{id:'aperturas',b:'bPPL',s:'3',r:'12–15'},{id:'press-militar',b:'bPPL',s:'4',r:'8–12'},{id:'elev-lat',b:'bPPL',s:'4',r:'12–15'},{id:'ext-triceps',b:'bPPL',s:'3',r:'8–12'}]},
        {dia:'Pull',desc:'Espalda + Bíceps',ejs:[{id:'jalones',b:'bPPL',s:'4',r:'8–12'},{id:'remo-barra',b:'bPPL',s:'4',r:'6–10'},{id:'pm-rumano',b:'bPPL',s:'3',r:'6–8'},{id:'curl-biceps',b:'bPPL',s:'4',r:'10–12'}]},
        {dia:'Legs',desc:'Piernas completo',ejs:[{id:'sentadilla',b:'bPPL',s:'5',r:'6–10'},{id:'sent-bulg',b:'bPPL',s:'3',r:'10–12'},{id:'ext-cuad',b:'bPPL',s:'3',r:'12–15'},{id:'pm-rumano',b:'bPPL',s:'3',r:'8–10'},{id:'gemelos',b:'bPPL',s:'4',r:'12–15'}]},
      ]},
      avanzado:{splits:[
        {dia:'Push A',desc:'Pecho énfasis',ejs:[{id:'press-banca',b:'bPPL',s:'5',r:'4–6'},{id:'press-inclinado',b:'bPPL',s:'4',r:'8–10'},{id:'aperturas',b:'bPPL',s:'3',r:'12–15'},{id:'press-militar',b:'bPPL',s:'4',r:'6–10'},{id:'elev-lat',b:'bPPL',s:'5',r:'12–20'},{id:'fondos',b:'bPPL',s:'4',r:'6–10'}]},
        {dia:'Pull A',desc:'Espalda énfasis',ejs:[{id:'jalones',b:'bPPL',s:'5',r:'6–10'},{id:'remo-barra',b:'bPPL',s:'5',r:'6–8'},{id:'pm-rumano',b:'bPPL',s:'3',r:'4–6'},{id:'curl-biceps',b:'bPPL',s:'5',r:'8–12'}]},
        {dia:'Legs A',desc:'Cuád énfasis',ejs:[{id:'sentadilla',b:'bPPL',s:'6',r:'4–8'},{id:'sent-bulg',b:'bPPL',s:'4',r:'8–12'},{id:'ext-cuad',b:'bPPL',s:'4',r:'12–15'},{id:'gemelos',b:'bPPL',s:'5',r:'12–20'}]},
      ]},
    }
  }
};

const SPLITS_DEF=[
  {dia:'Sesión A',desc:'Pecho + Espalda',ejercicios:[{id:'aperturas'},{id:'press-banca'},{id:'pullover'},{id:'jalones'}]},
  {dia:'Sesión B',desc:'Piernas + Gemelos',ejercicios:[{id:'ext-cuad'},{id:'sentadilla'},{id:'pm-rumano'},{id:'gemelos'}]},
  {dia:'Sesión C',desc:'Hombros + Brazos',ejercicios:[{id:'elev-lat'},{id:'press-militar'},{id:'curl-biceps'},{id:'ext-triceps'}]},
];

const PLAYLISTS=[
  {cat:'⚡ Metal / Fuerza',items:[{n:'Power Metal Workout',m:'Metal · alta BPM',id:'37i9dQZF1DX76Wlfdnj7AP'},{n:'Workout Beats Heavy',m:'Rock pesado · series largas',id:'37i9dQZF1DWXti3N4Wp5xy'}]},
  {cat:'🔥 Hip-Hop / Trap',items:[{n:'Rap Workout',m:'Hip-hop · energía constante',id:'37i9dQZF1DX2RxBh64BHjQ'},{n:'Trap Nation Training',m:'Trap · BPM perfectas',id:'37i9dQZF1DXdxcBWuJkRox'}]},
  {cat:'🧠 Lo-Fi / Focus',items:[{n:'Lo-Fi Beats to Train',m:'Lo-fi · sesiones largas',id:'37i9dQZF1DWWQRwui0ExPn'}]},
  {cat:'🎵 EDM',items:[{n:'Beast Mode EDM',m:'EDM · pico de energía',id:'37i9dQZF1DX32NsLKyzScr'}]},
];

// ── Storage ──────────────────────────────────────────────────
const LS={
  g:(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},
  s:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
};
const gPerfil=()=>LS.g('fuerza_perfil',{});
const gSplits=()=>LS.g('fuerza_splits',JSON.parse(JSON.stringify(SPLITS_DEF)));
const gPesos=()=>LS.g('fuerza_pesos',{});
const gHist=()=>LS.g('fuerza_historial',[]);
const sHist=h=>LS.s('fuerza_historial',h);
const gMacros=()=>LS.g('fuerza_macros',{});
const sMacros=m=>LS.s('fuerza_macros',m);
const gVoz=()=>({vozOn:true,idioma:'en',verbosidad:'completa',voiceIdx:-1,volumen:1,velocidad:0.88,pitch:0.88,...LS.g('fuerza_voz',{})});
const sVoz=c=>LS.s('fuerza_voz',c);

// ── Audio / JARVIS ──────────────────────────────────────────
let audioCtx=null,animFr=null,isSpeaking=false,speakQ=[],isProc=false;
const gCtx=()=>{if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();return audioCtx;};
function beep(f,d,v){try{const c=gCtx(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=f||880;g.gain.setValueAtTime(v||0.2,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+(d||0.2));o.start();o.stop(c.currentTime+(d||0.2));}catch(e){}}
function beepSet(){beep(660,0.08,0.18);}
function beepDone(){beep(880,0.1,0.25);setTimeout(()=>beep(1100,0.1,0.3),160);setTimeout(()=>beep(1320,0.18,0.35),320);}
function vibrate(p){try{if(navigator.vibrate)navigator.vibrate(p);}catch(e){}}

function speak(text,priority){
  const cfg=gVoz();if(!cfg.vozOn)return;
  if(priority){speakQ=[];try{window.speechSynthesis.cancel();}catch(e){}}
  speakQ.push(text);if(!isProc)processQ();
}
function processQ(){if(!speakQ.length){isProc=false;return;}isProc=true;doSpeak(speakQ.shift());}
function doSpeak(text){
  const cfg=gVoz(),synth=window.speechSynthesis;if(!synth){isProc=false;return;}
  synth.cancel();
  setSysStatus('TX');setSpeakUI(text,true);isSpeaking=true;startVizAnim();
  const voices=synth.getVoices(),lang=cfg.idioma==='es'?'es':'en';
  const fv=voices.filter(v=>v.lang.toLowerCase().startsWith(lang));
  const u=new SpeechSynthesisUtterance(text);
  u.lang=lang==='es'?'es-US':'en-US';u.rate=cfg.velocidad||0.88;
  u.pitch=cfg.pitch<0.85?0.5:cfg.pitch<0.92?0.7:0.85;u.volume=cfg.volumen||1;
  if(cfg.voiceIdx>=0&&cfg.voiceIdx<fv.length)u.voice=fv[cfg.voiceIdx];
  else if(fv.length>0)u.voice=fv[0];
  u.onend=()=>{isSpeaking=false;isProc=false;setSysStatus('ON');setSpeakUI('',false);stopVizAnim();setTimeout(processQ,250);};
  u.onerror=()=>{isSpeaking=false;isProc=false;setSysStatus('ON');setSpeakUI('',false);stopVizAnim();setTimeout(processQ,250);};
  synth.speak(u);
}
function setSysStatus(s){
  const d=document.getElementById('sys-dot'),l=document.getElementById('sys-lbl');
  if(d)d.style.background=s==='TX'?'#00D4FF':s==='ON'?'#00FF88':'#FF4455';
  if(l)l.textContent=s==='TX'?'TX':s==='ON'?'ONLINE':'ERR';
}
function setSpeakUI(text,on){
  document.querySelectorAll('.voz-mic').forEach(el=>el.className='voz-mic'+(on?' on':''));
  document.querySelectorAll('.voz-txt').forEach(el=>{el.textContent=on?'"'+text+'"':'Standby...';el.className='voz-txt'+(on?' on':'');});
  const sd=document.getElementById('speaking-display');if(sd){sd.textContent=on?'"'+text+'"':'Standby...';sd.className='speaking-display'+(on?' on':'');}
}
function startVizAnim(){
  const c=document.getElementById('viz-canvas');if(!c)return;
  const ctx=c.getContext('2d'),W=c.width,H=c.height;let t=0;
  function draw(){if(!isSpeaking){ctx.clearRect(0,0,W,H);return;}ctx.clearRect(0,0,W,H);const bars=50,bw=W/bars;for(let i=0;i<bars;i++){const fr=i/bars;const h=Math.max(2,(Math.sin(t*3+i*0.4)*0.3+0.5+Math.sin(t*7+i*0.8)*0.15+Math.random()*0.1)*H*0.82*Math.exp(-Math.pow((fr-0.35)*2.8,2))*1.2);const a=0.35+Math.exp(-Math.pow((fr-0.35)*3,2))*0.65;ctx.fillStyle=`rgba(0,212,255,${a.toFixed(2)})`;ctx.fillRect(i*bw+0.5,H-h,bw-1.5,h);}t+=0.055;animFr=requestAnimationFrame(draw);}
  if(animFr)cancelAnimationFrame(animFr);draw();
}
function stopVizAnim(){if(animFr){cancelAnimationFrame(animFr);animFr=null;}const c=document.getElementById('viz-canvas');if(c)c.getContext('2d').clearRect(0,0,c.width,c.height);}

const FRASES={
  en:{esencial:{setHecho:['Set complete.'],descansando:s=>`Rest ${Math.round(s/60)} min.`,treinta:'30 seconds.',diez:'10 seconds.',listo:'Ready. Next set.',ejCompleto:['Exercise complete.'],sesionFin:['Session complete.']},
    completa:{inicio:n=>`Initiating protocol. ${n}.`,instruccion:(s,r)=>`${s} set${s>1?'s':''} to failure. Target: ${r} reps.`,setHecho:['Set complete. Recovery protocol active.','Well executed. Rest now.','Acknowledged. Initiating recovery.'],descansando:s=>`${Math.round(s/60)} minute${s>=120?'s':''} recovery sequence.`,treinta:'Warning. 30 seconds remaining.',diez:'10 seconds. Prepare for next set.',listo:'Recovery complete. Proceed when ready.',ejCompleto:['Protocol complete. Performance optimal.','Target achieved. Next sequence.'],sesionFin:['All protocols executed. Outstanding performance today.','Training session complete. Excellent work.'],motivacion:['Maximum output required.','Push to absolute failure.','Final rep. Full commitment.']}},
  es:{esencial:{setHecho:['Set completado.'],descansando:s=>`Descansá ${Math.round(s/60)} min.`,treinta:'30 segundos.',diez:'10 segundos.',listo:'Listo. Siguiente serie.',ejCompleto:['Ejercicio completado.'],sesionFin:['Sesión completada.']},
    completa:{inicio:n=>`Iniciando protocolo. ${n}.`,instruccion:(s,r)=>`${s} serie${s>1?'s':''} al fallo. Rango: ${r} reps.`,setHecho:['Set completado. Protocolo de recuperación activo.','Bien ejecutado. A descansar.','Confirmado. Iniciando descanso.'],descansando:s=>`${Math.round(s/60)} minuto${s>=120?'s':''} de recuperación.`,treinta:'Atención. 30 segundos restantes.',diez:'10 segundos. Preparate.',listo:'Recuperación completa. Procedé cuando estés listo.',ejCompleto:['Protocolo completo. Rendimiento óptimo.','Objetivo alcanzado. Siguiente secuencia.'],sesionFin:['Todos los protocolos ejecutados. Esfuerzo sobresaliente.','Sesión completa. Excelente rendimiento hoy.'],motivacion:['Se requiere máxima potencia.','Empujá al fallo absoluto.','Última rep. Compromiso total.']}}
};
const rand=arr=>arr[Math.floor(Math.random()*arr.length)];
function gT(key,arg){const cfg=gVoz();const f=FRASES[cfg.idioma]?.[cfg.verbosidad]||FRASES.en.completa;const v=f[key];if(!v)return null;if(typeof v==='function')return v(arg);if(Array.isArray(v))return rand(v);return v;}
const vSet=()=>speak(gT('setHecho'));
const vDesc=s=>{const t=gT('descansando',s);if(t)speak(t);};
const vT30=()=>{const t=gT('treinta');if(t)speak(t);};
const vT10=()=>{const t=gT('diez');if(t)speak(t);};
const vListo=()=>{const t=gT('listo');if(t)speak(t,true);};
const vInicio=n=>{const t=gT('inicio',n);if(t)speak(t,true);};
const vInst=(s,r)=>{const t=gT('instruccion',s,r);if(t)setTimeout(()=>speak(t),1200);};
const vEjC=()=>{const t=gT('ejCompleto');if(t)speak(t);};
const vFin=()=>{const t=gT('sesionFin');if(t)speak(t,true);};

// ── Helpers ──────────────────────────────────────────────────
const fT=s=>{const m=Math.floor(s/60),sec=s%60;return m+':'+(sec<10?'0':'')+sec;};
const fD=ts=>new Date(ts).toLocaleDateString('es-AR',{day:'2-digit',month:'short',year:'2-digit'});
const isDeload=()=>{const h=gHist();return h.length>=12&&h.length%12>=9;};
const deloadSess=()=>Math.max(0,12-(gHist().length%12));

// ── Muscle SVG (CSS animation — mobile Chrome compatible) ─────
function muscleSVG(side,mData){
  const skin='#162438',out='#1e3550',PRI='#00D4FF',SEC='#FF9500',EST='rgba(74,158,255,0.55)';
  function c(m){
    if(!mData)return skin;
    if(mData.pri&&mData.pri.some(x=>m.includes(x)||x.includes(m)))return PRI;
    if(mData.sec&&mData.sec.some(x=>m.includes(x)||x.includes(m)))return SEC;
    if(mData.est&&mData.est.some(x=>m.includes(x)||x.includes(m)))return EST;
    return skin;
  }
  function cls(m){return c(m)!==skin?' class="musc-ani"':'';}
  if(side==='front')return `<svg viewBox="0 0 100 180" width="90" height="162" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="13" rx="9" ry="11" fill="#1e2e40" stroke="${out}" stroke-width="0.5"/>
    <rect x="44" y="23" width="12" height="7" rx="2" fill="#1a2a38" stroke="${out}" stroke-width="0.4"/>
    <path d="M36 29 Q50 25 64 29 L60 41 Q50 37 40 41Z" fill="${c('trapecio')}" stroke="${out}" stroke-width="0.4"${cls('trapecio')}/>
    <ellipse cx="32" cy="39" rx="6" ry="9" fill="${c('deltoides')}" stroke="${out}" stroke-width="0.4"${cls('deltoides')}/>
    <ellipse cx="68" cy="39" rx="6" ry="9" fill="${c('deltoides')}" stroke="${out}" stroke-width="0.4"${cls('deltoides')}/>
    <path d="M40 31 Q50 29 60 31 L61 51 Q50 55 39 51Z" fill="${c('pectoral')}" stroke="${out}" stroke-width="0.4"${cls('pectoral')}/>
    <path d="M44 55 L56 55 L57 79 L43 79Z" fill="#1a2a38" stroke="${out}" stroke-width="0.4"/>
    <line x1="50" y1="55" x2="50" y2="79" stroke="${out}" stroke-width="0.3"/>
    <line x1="44" y1="62" x2="56" y2="62" stroke="${out}" stroke-width="0.3"/>
    <line x1="44" y1="70" x2="56" y2="70" stroke="${out}" stroke-width="0.3"/>
    <ellipse cx="27" cy="51" rx="5" ry="11" fill="${c('biceps')}" stroke="${out}" stroke-width="0.4"${cls('biceps')}/>
    <ellipse cx="73" cy="51" rx="5" ry="11" fill="${c('biceps')}" stroke="${out}" stroke-width="0.4"${cls('biceps')}/>
    <ellipse cx="25" cy="52" rx="3" ry="9" fill="${c('triceps')}" stroke="${out}" stroke-width="0.3"${cls('triceps')}/>
    <ellipse cx="75" cy="52" rx="3" ry="9" fill="${c('triceps')}" stroke="${out}" stroke-width="0.3"${cls('triceps')}/>
    <ellipse cx="25" cy="67" rx="4" ry="9" fill="${c('antebrazo')}" stroke="${out}" stroke-width="0.3"${cls('antebrazo')}/>
    <ellipse cx="75" cy="67" rx="4" ry="9" fill="${c('antebrazo')}" stroke="${out}" stroke-width="0.3"${cls('antebrazo')}/>
    <ellipse cx="42" cy="84" rx="9" ry="7" fill="${c('gluteos')}" stroke="${out}" stroke-width="0.3"${cls('gluteos')}/>
    <ellipse cx="58" cy="84" rx="9" ry="7" fill="${c('gluteos')}" stroke="${out}" stroke-width="0.3"${cls('gluteos')}/>
    <ellipse cx="42" cy="104" rx="10" ry="21" fill="${c('cuadriceps')}" stroke="${out}" stroke-width="0.4"${cls('cuadriceps')}/>
    <ellipse cx="58" cy="104" rx="10" ry="21" fill="${c('cuadriceps')}" stroke="${out}" stroke-width="0.4"${cls('cuadriceps')}/>
    <ellipse cx="42" cy="127" rx="7" ry="5" fill="#1a2a38" stroke="${out}" stroke-width="0.3"/>
    <ellipse cx="58" cy="127" rx="7" ry="5" fill="#1a2a38" stroke="${out}" stroke-width="0.3"/>
    <ellipse cx="42" cy="146" rx="6" ry="13" fill="${c('tibial')}" stroke="${out}" stroke-width="0.3"${cls('tibial')}/>
    <ellipse cx="58" cy="146" rx="6" ry="13" fill="${c('tibial')}" stroke="${out}" stroke-width="0.3"${cls('tibial')}/>
    <ellipse cx="42" cy="161" rx="7" ry="4" fill="#1a2a38" stroke="${out}" stroke-width="0.3"/>
    <ellipse cx="58" cy="161" rx="7" ry="4" fill="#1a2a38" stroke="${out}" stroke-width="0.3"/>
  </svg>`;
  return `<svg viewBox="0 0 100 180" width="90" height="162" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="13" rx="9" ry="11" fill="#1e2e40" stroke="${out}" stroke-width="0.5"/>
    <rect x="44" y="23" width="12" height="7" rx="2" fill="#1a2a38" stroke="${out}" stroke-width="0.4"/>
    <path d="M36 29 Q50 25 64 29 L62 49 Q50 45 38 49Z" fill="${c('trapecio')}" stroke="${out}" stroke-width="0.4"${cls('trapecio')}/>
    <ellipse cx="31" cy="39" rx="6" ry="9" fill="${c('deltoides')}" stroke="${out}" stroke-width="0.4"${cls('deltoides')}/>
    <ellipse cx="69" cy="39" rx="6" ry="9" fill="${c('deltoides')}" stroke="${out}" stroke-width="0.4"${cls('deltoides')}/>
    <path d="M38 47 Q32 59 34 77 L44 79 L44 49Z" fill="${c('dorsal')}" stroke="${out}" stroke-width="0.4"${cls('dorsal')}/>
    <path d="M62 47 Q68 59 66 77 L56 79 L56 49Z" fill="${c('dorsal')}" stroke="${out}" stroke-width="0.4"${cls('dorsal')}/>
    <path d="M40 37 Q50 33 60 37 L58 51 Q50 49 42 51Z" fill="${c('romboides')}" stroke="${out}" stroke-width="0.4"${cls('romboides')}/>
    <rect x="42" y="71" width="16" height="12" rx="3" fill="${c('lumbar')}" stroke="${out}" stroke-width="0.4"${cls('lumbar')}/>
    <ellipse cx="26" cy="51" rx="5" ry="11" fill="${c('triceps')}" stroke="${out}" stroke-width="0.4"${cls('triceps')}/>
    <ellipse cx="74" cy="51" rx="5" ry="11" fill="${c('triceps')}" stroke="${out}" stroke-width="0.4"${cls('triceps')}/>
    <ellipse cx="42" cy="89" rx="11" ry="11" fill="${c('gluteos')}" stroke="${out}" stroke-width="0.4"${cls('gluteos')}/>
    <ellipse cx="58" cy="89" rx="11" ry="11" fill="${c('gluteos')}" stroke="${out}" stroke-width="0.4"${cls('gluteos')}/>
    <ellipse cx="42" cy="111" rx="9" ry="17" fill="${c('isquios')}" stroke="${out}" stroke-width="0.4"${cls('isquios')}/>
    <ellipse cx="58" cy="111" rx="9" ry="17" fill="${c('isquios')}" stroke="${out}" stroke-width="0.4"${cls('isquios')}/>
    <ellipse cx="42" cy="146" rx="7" ry="15" fill="${c('gemelos')}" stroke="${out}" stroke-width="0.4"${cls('gemelos')}/>
    <ellipse cx="58" cy="146" rx="7" ry="15" fill="${c('gemelos')}" stroke="${out}" stroke-width="0.4"${cls('gemelos')}/>
    <ellipse cx="42" cy="163" rx="7" ry="4" fill="#1a2a38" stroke="${out}" stroke-width="0.3"/>
    <ellipse cx="58" cy="163" rx="7" ry="4" fill="#1a2a38" stroke="${out}" stroke-width="0.3"/>
  </svg>`;
}

// ── PERFIL ────────────────────────────────────────────────────
let PL={nivel:'',objetivo:'',equipo:'',edad:'',lesiones:[],_step:0};
const NIVELES=[{id:'principiante',l:'Principiante',d:'Menos de 1 año',i:'◎'},{id:'intermedio',l:'Intermedio',d:'1–4 años',i:'◈'},{id:'avanzado',l:'Avanzado',d:'Más de 4 años',i:'◉'}];
const OBJETIVOS=[{id:'fuerza',l:'Fuerza máxima',d:'Aumentar 1RM en compuestos',i:'↑'},{id:'hipertrofia',l:'Hipertrofia',d:'Maximizar masa muscular',i:'◆'},{id:'mantenimiento',l:'Mantenimiento',d:'Sostener con mínimo volumen',i:'◇'}];
const EQUIPOS=[{id:'gym',l:'Gym completo',d:'Barras, mancuernas, máquinas',i:'⊞'},{id:'casa',l:'Casa',d:'Equipamiento básico',i:'⊡'},{id:'mixto',l:'Mixto',d:'Gym + casa',i:'⊟'}];
const LESIONES=['hombros','rodillas','lumbar','codos','muñecas','cuello','caderas','tobillos'];
const STEPS=['nivel','objetivo','equipo','edad','lesiones'];

function rPerfil(){
  const saved=gPerfil();
  if(saved.nivel){
    const prot=detProto(saved);
    document.getElementById('s-perfil').innerHTML=`
      <div class="section">
        <div class="sec-title">Perfil activo</div>
        <div class="card hl">
          <div class="card-row"><div class="row-label">Nivel</div><div style="font-size:11px;font-weight:700;color:var(--ac)">${saved.nivel}</div></div>
          <div class="card-row"><div class="row-label">Objetivo</div><div style="font-size:11px;font-weight:700;color:var(--ac)">${saved.objetivo}</div></div>
          <div class="card-row"><div class="row-label">Equipamiento</div><div style="font-size:11px;font-weight:700;color:var(--ac)">${saved.equipo}</div></div>
          <div class="card-row"><div class="row-label">Edad</div><div style="font-size:11px;font-weight:700;color:var(--ac)">${saved.edad} años</div></div>
          ${saved.lesiones?.length?`<div class="card-row"><div class="row-label">Limitaciones</div><div style="font-size:11px;font-weight:700;color:var(--red)">${saved.lesiones.join(', ')}</div></div>`:''}
        </div>
        <button class="btn-primary" style="margin-top:9px;background:var(--s3);border-color:var(--b2);color:var(--mt2)" onclick="editPerfil()">Editar perfil</button>
      </div>
      <div class="section">
        <div class="sec-title">Protocolo recomendado</div>
        <div class="card hl" style="padding:13px 15px">
          <div style="font-size:8px;color:var(--mt);letter-spacing:1px;margin-bottom:7px">BASADO EN TU PERFIL</div>
          <div style="font-size:20px;font-weight:900;color:var(--ac);letter-spacing:1px;margin-bottom:4px">${prot}</div>
          <div style="font-size:10px;color:var(--mt);line-height:1.5">${descProto(saved)}</div>
          <button class="btn-primary" style="margin-top:10px;font-size:10px;padding:9px" onclick="ST('protocolos')">Ver rutinas →</button>
        </div>
      </div><div style="height:20px"></div>`;
    return;
  }
  rOnboarding();
}
function editPerfil(){PL={nivel:'',objetivo:'',equipo:'',edad:'',lesiones:[],_step:0};LS.s('fuerza_perfil',null);rOnboarding();}
function rOnboarding(){
  const step=PL._step||0,cur=STEPS[step];
  document.getElementById('main-prog').style.width=Math.round(step/STEPS.length*100)+'%';
  const canN=()=>{if(cur==='nivel')return!!PL.nivel;if(cur==='objetivo')return!!PL.objetivo;if(cur==='equipo')return!!PL.equipo;if(cur==='edad')return PL.edad&&parseInt(PL.edad)>0;return true;};
  let html='<div class="section">';
  if(cur==='nivel'){html+=`<div class="sec-title">Nivel de experiencia</div>`;NIVELES.forEach(n=>html+=optCard(n,PL.nivel===n.id,`selOpt('nivel','${n.id}')`));}
  else if(cur==='objetivo'){html+=`<div class="sec-title">Objetivo principal</div>`;OBJETIVOS.forEach(o=>html+=optCard(o,PL.objetivo===o.id,`selOpt('objetivo','${o.id}')`));}
  else if(cur==='equipo'){html+=`<div class="sec-title">Equipamiento</div>`;EQUIPOS.forEach(e=>html+=optCard(e,PL.equipo===e.id,`selOpt('equipo','${e.id}')`));}
  else if(cur==='edad'){html+=`<div class="sec-title">Datos físicos</div><div class="inp-group" style="margin-bottom:12px"><div class="inp-lbl">Edad</div><input class="input-field" type="number" placeholder="63" inputmode="numeric" value="${PL.edad||''}" oninput="PL.edad=this.value"></div>`;}
  else if(cur==='lesiones'){html+=`<div class="sec-title">Limitaciones físicas</div><div style="font-size:10px;color:var(--mt);margin-bottom:10px;line-height:1.5">Seleccioná zonas con lesiones o limitaciones.</div><div class="chips"><div class="chip ${PL.lesiones.length===0?'active':''}" onclick="clearLes()">Sin lesiones</div>${LESIONES.map(l=>`<div class="chip warn ${PL.lesiones.includes(l)?'active':''}" onclick="togLes('${l}')">${l}</div>`).join('')}</div>`;}
  html+=`</div><div style="padding:0 20px 20px"><button class="btn-primary" onclick="nextStep()" ${canN()?'':'disabled'}>${step===STEPS.length-1?'Confirmar perfil →':'Continuar →'}</button>${step>0?`<button class="btn-ghost" onclick="prevStep()">← Volver</button>`:''}</div>`;
  document.getElementById('s-perfil').innerHTML=html;
}
function optCard(item,sel,onclick){return `<div class="opt-card ${sel?'sel':''}" onclick="${onclick}"><div class="opt-icon">${item.i}</div><div style="flex:1"><div class="opt-label">${item.l}</div><div class="opt-desc">${item.d}</div></div><div class="opt-check">${sel?'✓':''}</div></div>`;}
function selOpt(k,v){PL[k]=v;rOnboarding();}
function togLes(l){PL.lesiones.includes(l)?PL.lesiones=PL.lesiones.filter(x=>x!==l):PL.lesiones.push(l);rOnboarding();}
function clearLes(){PL.lesiones=[];rOnboarding();}
function nextStep(){if((PL._step||0)>=STEPS.length-1){const{_step,...p}=PL;LS.s('fuerza_perfil',p);document.getElementById('main-prog').style.width='100%';rPerfil();}else{PL._step=(PL._step||0)+1;rOnboarding();}}
function prevStep(){PL._step=Math.max(0,(PL._step||0)-1);rOnboarding();}
function detProto(p){const edad=parseInt(p.edad)||30;if(p.objetivo==='fuerza'&&p.nivel!=='principiante')return '5×5';if(p.objetivo==='hipertrofia'&&p.nivel==='avanzado')return 'PPL';if(p.objetivo==='hipertrofia'||(edad>50&&p.objetivo!=='fuerza'))return 'Heavy Duty';if(p.objetivo==='mantenimiento'||edad>55)return 'HIT';return '5×5';}
function descProto(p){const m={'5×5':'Fuerza progresiva. 5×5 compuestos. +2.5kg/sesión.','PPL':'Push/Pull/Legs. 6 días. Máximo volumen.','Heavy Duty':'Alta intensidad, bajo volumen. 1 serie al fallo. Mike Mentzer.','HIT':'Sesiones cortas. 2 días/semana. Eficiencia máxima.'};return m[detProto(p)]||'';}

// ── PROTOCOLOS ────────────────────────────────────────────────
let protoView='list',protoSel=null,protoNivel='intermedio';
function rProtocolos(){protoView==='list'?rProtoList():rProtoDetail();}
function rProtoList(){
  document.getElementById('s-protocolos').innerHTML=`<div style="padding:12px 20px 6px"><div class="sec-title">Seleccionar protocolo</div></div><div class="proto-grid">${Object.entries(PROTOCOLOS).map(([k,p])=>`<div class="proto-card" style="border-color:${p.color}22" onclick="selProto('${k}')"><div class="proto-dot" style="background:${p.color}"></div><div class="proto-name" style="color:${p.color}">${p.nombre}</div><div class="proto-desc">${p.desc}</div><div class="proto-autor">${p.autor}</div></div>`).join('')}</div>`;
}
function selProto(k){protoSel=k;protoView='detail';rProtoDetail();}
function rProtoDetail(){
  const p=PROTOCOLOS[protoSel],rutina=p.niveles[protoNivel];
  document.getElementById('s-protocolos').innerHTML=`
    <button class="btn-ghost" onclick="protoView='list';rProtocolos()">← Protocolos</button>
    <div style="padding:10px 20px 8px;border-bottom:1px solid var(--b)">
      <div style="font-size:18px;font-weight:900;color:${p.color};letter-spacing:1px">${p.nombre}</div>
      <div style="font-size:10px;color:var(--mt);margin-top:2px">${p.desc} — ${p.autor}</div>
      <div class="chips" style="margin-top:8px;margin-bottom:0">${p.chips.map(c=>`<div class="chip active" style="border-color:${p.color}40;color:${p.color};background:${p.color}10">${c}</div>`).join('')}</div>
    </div>
    <div class="nivel-bar" style="padding-top:10px">${['principiante','intermedio','avanzado'].map(n=>`<div class="nivel-btn ${n===protoNivel?'active':''}" onclick="setNivel('${n}')">${n.charAt(0).toUpperCase()+n.slice(1)}</div>`).join('')}</div>
    ${rutina.splits.map(split=>`<div class="split-block"><div class="split-hdr"><div><div class="split-dia">${split.dia}</div><div class="split-desc">${split.desc}</div></div><div style="font-size:9px;color:var(--mt)">${split.ejs.length} ejs.</div></div>${split.ejs.map((item,i)=>{const e=EJ[item.id]||{n:item.id};return `<div class="split-ej" onclick="showMusculo('${item.id}')"><div class="split-ej-num">${i+1}</div><div style="flex:1"><div class="split-ej-nombre">${e.n} <span class="badge ${item.b}">${item.b==='bHD'?'HD':item.b==='b5x5'?'5×5':item.b==='bHIT'?'HIT':item.b==='bPRE'?'Pre':item.b==='bCOMP'?'Comp':'PPL'}</span></div><div class="split-ej-sets">${item.s} series × ${item.r}</div></div><span style="color:var(--mt);font-size:11px">💪</span></div>`;}).join('')}</div>`).join('')}
    <div style="height:20px"></div>`;
}
function setNivel(n){protoNivel=n;rProtoDetail();}
function showMusculo(ejId){
  const e=EJ[ejId]||{n:ejId},mData=MUSCULO_GRUPOS[ejId]||null;
  const front=muscleSVG('front',mData),back=muscleSVG('back',mData);
  const all=[...(mData?.pri||[]).map(m=>({m,t:'pri'})),...(mData?.sec||[]).map(m=>({m,t:'sec'})),...(mData?.est||[]).map(m=>({m,t:'est'}))];
  const modal=document.createElement('div');
  modal.id='musculo-modal';
  modal.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:999;display:flex;align-items:center;justify-content:center;padding:16px';
  modal.onclick=e=>{if(e.target===modal)modal.remove();};
  modal.innerHTML=`<div style="background:#0f1e2e;border:1px solid rgba(0,212,255,0.22);border-radius:13px;padding:16px;width:100%;max-width:360px"><div style="font-size:13px;font-weight:800;color:#00D4FF;margin-bottom:3px">${e.n}</div><div style="font-size:9px;color:#4a7a99;margin-bottom:10px">Músculos involucrados · toca fuera para cerrar</div><div style="display:flex;gap:8px;margin-bottom:6px;font-size:9px"><span>◉ <span style="color:#00D4FF">Primario</span></span><span>◉ <span style="color:#FF9500">Secundario</span></span><span>◉ <span style="color:rgba(74,158,255,0.7)">Estabilizador</span></span></div><div style="display:flex;gap:8px;justify-content:center;margin-bottom:10px"><div><div style="font-size:8px;color:#4a7a99;text-align:center;margin-bottom:3px;letter-spacing:1px">ANTERIOR</div>${front}</div><div><div style="font-size:8px;color:#4a7a99;text-align:center;margin-bottom:3px;letter-spacing:1px">POSTERIOR</div>${back}</div></div><div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px">${all.map(({m,t})=>{const col=t==='pri'?'#00D4FF':t==='sec'?'#FF9500':'rgba(74,158,255,0.7)';return `<span style="font-size:9px;padding:2px 7px;border-radius:8px;border:1px solid ${col}30;color:${col};background:${col}12">${m}</span>`;}).join('')}</div><button onclick="document.getElementById('musculo-modal').remove()" style="width:100%;padding:9px;background:#162438;border:1px solid rgba(0,212,255,0.16);border-radius:7px;color:#7ab8d4;font-size:11px;cursor:pointer">Cerrar</button></div>`;
  document.body.appendChild(modal);
}

// ── BIBLIOTECA ────────────────────────────────────────────────
let bibG='todos',bibE=null;
const GRUPOS=['todos','pecho','espalda','piernas','hombros','biceps','triceps'];
function rBiblioteca(){
  const ids=Object.keys(EJ).filter(id=>bibG==='todos'||EJ[id].g===bibG);
  document.getElementById('s-biblioteca').innerHTML=`
    <div style="display:flex;gap:4px;padding:10px 20px 7px;overflow-x:auto;-webkit-overflow-scrolling:touch">${GRUPOS.map(g=>`<div class="chip ${bibG===g?'active':''}" onclick="setBibG('${g}')">${g==='todos'?'Todos':g.charAt(0).toUpperCase()+g.slice(1)}</div>`).join('')}</div>
    <div style="padding:0 20px">
      ${ids.map(id=>{const e=EJ[id],exp=bibE===id;const cls=e.t==='pre'?'ej-card lPRE':e.t==='compuesto'?'ej-card lCOMP':'ej-card lHD';const badge=e.t==='pre'?'bPRE':e.t==='compuesto'?'bCOMP':'bHD';const blabel=e.t==='pre'?'Pre-agot.':e.t==='compuesto'?'Compuesto':'Principal';const mData=MUSCULO_GRUPOS[id]||null;
        return `<div class="${cls}"><div class="ej-header" onclick="setBibE('${id}')"><div style="flex:1"><div class="ej-nombre">${e.n} <span class="badge ${badge}">${blabel}</span></div><div class="ej-meta">${e.g}</div></div><div style="color:var(--mt);font-size:10px">${exp?'▲':'▼'}</div></div>${exp?`<div class="ej-body"><div class="musculo-viewer"><div class="svg-col">${muscleSVG('front',mData)}<div class="svg-lbl">Anterior</div></div><div class="svg-col">${muscleSVG('back',mData)}<div class="svg-lbl">Posterior</div></div></div><div style="display:flex;gap:5px;margin-bottom:9px;flex-wrap:wrap;font-size:8px"><span>◉ <span style="color:#00D4FF">Primario</span></span><span>◉ <span style="color:#FF9500">Secundario</span></span><span>◉ <span style="color:rgba(74,158,255,0.7)">Estabilizador</span></span></div><div class="edr"><span class="edk">Series</span><span class="edv">${e.s}</span></div><div class="edr"><span class="edk">Reps</span><span class="edv">${e.r}</span></div><div class="edr"><span class="edk">Descanso</span><span class="edv">${e.d}</span></div><div class="edr"><span class="edk">Primario</span><span class="edv">${mData?.pri?.join(', ')||'—'}</span></div><div class="edr"><span class="edk">Secundario</span><span class="edv">${mData?.sec?.join(', ')||'—'}</span></div><div class="ej-nota">${e.nota}</div></div>`:''}</div>`;
      }).join('')}
    </div><div style="height:20px"></div>`;
}
function setBibG(g){bibG=g;bibE=null;rBiblioteca();}
function setBibE(id){bibE=bibE===id?null:id;rBiblioteca();}

// ── SESIÓN / TRACKER ──────────────────────────────────────────
let TR={view:'select',splitIdx:null,elapsed:0,elTmr:null,rs:0,rt:0,rr:false,rTmr:null,ejs:[],expEj:null};
function initEjs(idx){const splits=gSplits(),pesos=gPesos(),deload=isDeload();return splits[idx].ejercicios.map(item=>{let peso=pesos[item.id]||0;if(deload&&peso>0)peso=Math.round(peso*0.6/2.5)*2.5;return{id:item.id,completado:false,sets:[{p:peso||'',r:'',done:false}]};});}
function startElapsed(){if(TR.elTmr)clearInterval(TR.elTmr);TR.elTmr=setInterval(()=>{TR.elapsed++;const el=document.getElementById('elapsed');if(el)el.textContent=fT(TR.elapsed);},1000);}
function startRest(secs){
  if(TR.rTmr)clearInterval(TR.rTmr);TR.rs=secs;TR.rt=secs;TR.rr=true;vDesc(secs);renderRest();
  TR.rTmr=setInterval(()=>{TR.rs--;if(TR.rs===30)vT30();if(TR.rs===10)vT10();if(TR.rs<=0){clearInterval(TR.rTmr);TR.rr=false;TR.rs=0;beepDone();vibrate([200,100,200,100,400]);vListo();renderRest();}else renderRest();},1000);
}
function stopRest(){if(TR.rTmr)clearInterval(TR.rTmr);TR.rr=false;TR.rs=0;renderRest();}
function renderRest(){
  const el=document.getElementById('rest-block');if(!el)return;
  const{rs:s,rr:r,rt:t}=TR,pct=t>0?Math.round((1-s/t)*100):100;
  el.className='rest-block'+(r?' running':s===0&&t>0?' done':'');
  el.innerHTML=`<svg class="rest-ring" viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="none" stroke="rgba(0,212,255,0.1)" stroke-width="3"/><circle cx="25" cy="25" r="20" fill="none" stroke="${r?'#00D4FF':'#00FF88'}" stroke-width="3" stroke-dasharray="${Math.round(2*Math.PI*20)}" stroke-dashoffset="${Math.round(2*Math.PI*20*(r?(1-pct/100):0))}" stroke-linecap="round" transform="rotate(-90 25 25)" style="transition:stroke-dashoffset .9s"/><text x="25" y="29" text-anchor="middle" font-size="10" font-weight="700" fill="${r?'#00D4FF':'#e0f4ff'}" font-family="monospace">${fT(s)}</text></svg><div class="rest-info"><div class="rest-lbl">Recovery</div><div class="rest-status">${r?pct+'% transcurrido':s===0&&t>0?'Complete. Proceed.':'Initiate recovery'}</div></div><div class="rest-btns">${r?`<button class="rbtn stop" onclick="stopRest()">Stop</button>`:`<button class="rbtn" onclick="startRest(90)">1'30</button><button class="rbtn go" onclick="startRest(180)">3'</button><button class="rbtn" onclick="startRest(300)">5'</button>`}</div>`;
}
function setDone(ei,si){const s=TR.ejs[ei].sets[si];s.done=!s.done;if(s.done){beepSet();vibrate(60);vSet();setTimeout(()=>startRest(180),800);}rTracker();}
function updF(ei,si,f,v){TR.ejs[ei].sets[si][f]=v;}
function addSet(ei){TR.ejs[ei].sets.push({p:TR.ejs[ei].sets[0].p||'',r:'',done:false});rTracker();}
function compEj(ei){
  TR.ejs[ei].completado=!TR.ejs[ei].completado;
  if(TR.ejs[ei].completado){vEjC();const next=TR.ejs.findIndex((e,i)=>i>ei&&!e.completado);if(next>=0){TR.expEj=next;setTimeout(()=>{vInicio(EJ[TR.ejs[next].id]?.n||TR.ejs[next].id);vInst(TR.ejs[next].sets.length,'6–10');},700);}else setTimeout(()=>{if(TR.ejs.every(e=>e.completado))vFin();},600);}
  else TR.expEj=ei;
  rTracker();
}
function togEj(ei){TR.expEj=TR.expEj===ei?null:ei;rTracker();}
function rSelect(){
  const splits=gSplits(),h=gHist();
  const lastIdx=h.length>0?h[0].splitIdx:null,nextIdx=lastIdx!=null?(lastIdx+1)%splits.length:0;
  document.getElementById('s-sesion').innerHTML=`
    <div class="section">
      <div class="sec-title">Seleccionar sesión</div>
      ${splits.map((s,i)=>`<div class="opt-card ${i===nextIdx?'sel':''}" onclick="iniciarSesion(${i})"><div style="flex:1"><div class="opt-label">${s.dia}</div><div class="opt-desc">${s.desc} · ${s.ejercicios.length} ejercicios</div></div><div style="font-size:10px;color:${i===nextIdx?'var(--ac)':'var(--mt)'}">${i===nextIdx?'Siguiente →':'Iniciar'}</div></div>`).join('')}
      ${h.length>0?`<div class="card" style="margin-top:8px;padding:9px 13px"><div style="font-size:8px;color:var(--mt);text-transform:uppercase;letter-spacing:1px;margin-bottom:3px">Última sesión</div><div style="font-size:12px;font-weight:600">${h[0].dia} — ${fD(h[0].ts)}</div><div style="font-size:9px;color:var(--mt);margin-top:1px">${h[0].totalSets} sets · ${h[0].totalKg} kg · ${fT(h[0].duracion)}</div></div>`:''}
    </div>
    <div class="${isDeload()?'deload-banner on':'deload-banner off'}"><div class="db-t">${isDeload()?'⚡ Semana de descarga':'Ciclo normal'}</div><div class="db-d">${isDeload()?'Cargas al 60%. Recuperación activa.':'Descarga en '+deloadSess()+' sesiones.'}</div></div>`;
}
function iniciarSesion(idx){
  TR.view='tracker';TR.splitIdx=idx;TR.elapsed=0;TR.ejs=initEjs(idx);TR.expEj=0;
  startElapsed();rTracker();
  const splits=gSplits();
  setTimeout(()=>{speak(gVoz().idioma==='es'?`Iniciando ${splits[idx].dia}.`:`Initiating ${splits[idx].dia}.`,true);setTimeout(()=>vInicio(EJ[TR.ejs[0].id]?.n||TR.ejs[0].id),1400);},500);
}
function rTracker(){
  const splits=gSplits(),split=splits[TR.splitIdx];
  const comp=TR.ejs.filter(e=>e.completado).length,total=TR.ejs.length,allDone=comp===total,deload=isDeload();
  const ejHtml=TR.ejs.map((ej,ei)=>{
    const e=EJ[ej.id]||{n:ej.id},exp=TR.expEj===ei,sd=ej.sets.filter(s=>s.done).length;
    const body=exp?`<div class="sets-panel"><div class="sets-hd"><div class="sh">N</div><div class="sh">Peso</div><div class="sh">Reps</div><div class="sh">Vol</div><div class="sh"></div></div>${ej.sets.map((s,si)=>{const vol=(parseFloat(s.p)||0)*(parseInt(s.r)||0);return `<div class="set-row ${s.done?'done':''}"><div class="set-num">${si+1}</div><input class="set-inp" type="number" inputmode="decimal" placeholder="kg" step="0.5" value="${s.p}" oninput="updF(${ei},${si},'p',this.value)"><input class="set-inp" type="number" inputmode="numeric" placeholder="reps" min="1" max="30" value="${s.r}" oninput="updF(${ei},${si},'r',this.value)"><div class="set-vol">${vol>0?Math.round(vol):'—'}</div><button class="set-chk ${s.done?'done':''}" onclick="setDone(${ei},${si})">${s.done?'✓':'○'}</button></div>`;}).join('')}<button class="add-set-btn" onclick="addSet(${ei})"><span style="color:var(--ac)">+</span> Set</button><button class="completar-ej ${ej.completado?'done':''}" onclick="compEj(${ei})">${ej.completado?'✓ COMPLETADO':'Marcar ejercicio completado'}</button></div>`:'';
    return `<div class="ej-tracker ${ej.completado?'done-ej':''} ${exp&&!ej.completado?'active':''}"><div class="ej-t-hdr" onclick="togEj(${ei})"><div class="ej-t-chk">${ej.completado?'✓':''}</div><div style="flex:1"><div class="ej-t-nombre">${e.n}${deload?'<span class="badge" style="background:rgba(255,149,0,0.1);color:#FF9500;border:1px solid rgba(255,149,0,0.2);margin-left:5px">60%</span>':''}</div><div class="ej-t-meta">${sd}/${ej.sets.length} sets completados</div></div><div style="color:var(--mt);font-size:10px">${exp?'▲':'▼'}</div></div>${body}</div>`;
  }).join('');
  document.getElementById('s-sesion').innerHTML=`
    <div class="voz-bar"><div class="voz-mic" id="voz-mic"></div><div class="voz-txt" id="voz-txt">Standby...</div></div>
    <div class="tracker-hdr"><div class="tracker-dia">${split.dia} — ${split.desc}</div><div class="tracker-meta"><span id="elapsed" class="elapsed">${fT(TR.elapsed)}</span><span>${comp}/${total} ejercicios</span></div></div>
    <div id="rest-block" class="rest-block"><svg class="rest-ring" viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="none" stroke="rgba(0,212,255,0.1)" stroke-width="3"/><text x="25" y="29" text-anchor="middle" font-size="10" fill="#4a7a99" font-family="monospace">3:00</text></svg><div class="rest-info"><div class="rest-lbl">Recovery</div><div class="rest-status">Complete a set to initiate</div></div><div class="rest-btns"><button class="rbtn" onclick="startRest(90)">1'30</button><button class="rbtn go" onclick="startRest(180)">3'</button><button class="rbtn" onclick="startRest(300)">5'</button></div></div>
    <div class="prog-strip"><div class="prog-bg"><div class="prog-bar-fill" style="width:${Math.round(comp/total*100)}%"></div></div><div class="prog-lbl">${Math.round(comp/total*100)}% COMPLETADO</div></div>
    ${ejHtml}
    ${allDone?`<div class="fin-banner"><div><div style="font-size:11px;font-weight:800;color:var(--green);letter-spacing:1px">ALL PROTOCOLS COMPLETE</div><div style="font-size:9px;color:var(--mt);margin-top:1px">${fT(TR.elapsed)} · ${TR.ejs.reduce((a,e)=>a+e.sets.filter(s=>s.done).length,0)} SETS</div></div><button class="fin-btn" onclick="finSesion()">FINALIZAR →</button></div>`:`<div style="padding:5px 20px 0"><button onclick="finSesion()" style="width:100%;padding:9px;background:none;border:1px solid var(--b2);border-radius:8px;color:var(--mt);font-size:9px;cursor:pointer;letter-spacing:0.5px">Finalizar sesión ahora</button></div>`}
    <div style="height:60px"></div>`;
}
function finSesion(){
  const splits=gSplits(),split=splits[TR.splitIdx],h=gHist();
  let totalSets=0,totalKg=0,ejComp=0;
  const detalle=TR.ejs.map(ej=>{const sets=ej.sets.filter(s=>s.done);totalSets+=sets.length;sets.forEach(s=>{if(s.p&&s.r)totalKg+=parseFloat(s.p)*(parseInt(s.r)||0);});if(ej.completado)ejComp++;return{id:ej.id,sets:sets.length,maxPeso:Math.max(...sets.map(s=>parseFloat(s.p)||0),0),maxReps:Math.max(...sets.map(s=>parseInt(s.r)||0),0)};});
  h.unshift({ts:Date.now(),splitIdx:TR.splitIdx,dia:split.dia,desc:split.desc,duracion:TR.elapsed,totalSets,totalKg:Math.round(totalKg),ejCompletados:ejComp,deload:isDeload(),detalle});
  sHist(h);if(TR.elTmr)clearInterval(TR.elTmr);if(TR.rTmr)clearInterval(TR.rTmr);
  Object.assign(TR,{view:'select',splitIdx:null,elapsed:0,ejs:[],expEj:null,rs:0,rr:false});
  ST('historial');
}
function rSesion(){TR.view==='tracker'?rTracker():rSelect();}

// ── HISTORIAL ─────────────────────────────────────────────────
function rHistorial(){
  const h=gHist();
  if(!h.length){document.getElementById('s-historial').innerHTML=`<div class="empty"><div class="empty-icon">◈</div><div>Sin sesiones registradas.</div></div>`;return;}
  document.getElementById('s-historial').innerHTML=h.map(s=>`<div class="sh-card"><div class="sh-hdr"><div><span class="sh-dia">${s.dia}</span><span class="badge ${s.deload?'bPRE':'bHD'}" style="margin-left:7px">${s.deload?'DESCARGA':'NORMAL'}</span></div><div class="sh-fecha">${fD(s.ts)} · ${fT(s.duracion)}</div></div><div class="sh-stats"><div class="sh-stat"><div class="sh-val">${s.totalSets}</div><div class="sh-key">Sets</div></div><div class="sh-stat"><div class="sh-val">${s.totalKg.toLocaleString('es-AR')}</div><div class="sh-key">Kg</div></div><div class="sh-stat"><div class="sh-val">${s.ejCompletados}</div><div class="sh-key">Ejs</div></div><div class="sh-stat"><div class="sh-val">${fT(s.duracion)}</div><div class="sh-key">Tiempo</div></div></div><div class="sh-ejs">${s.detalle.filter(d=>d.sets>0).map(d=>`<div class="sh-ej"><div class="sh-n">${EJ[d.id]?.n||d.id}</div><div class="sh-d">${d.maxPeso>0?d.maxPeso+' kg':''} ${d.maxReps>0?'×'+d.maxReps:''}</div></div>`).join('')}</div></div>`).join('')+`<button class="export-btn" onclick="exportCSV()">⬇ Exportar CSV</button><div style="height:20px"></div>`;
}
function exportCSV(){
  const h=gHist();if(!h.length){alert('Sin datos.');return;}
  const rows=[['Fecha','Sesión','Tipo','Duración','Sets','Kg vol.','Ejercicios','Descarga']];
  h.forEach(s=>rows.push([fD(s.ts),s.dia,s.desc,fT(s.duracion),s.totalSets,s.totalKg,s.ejCompletados,s.deload?'Sí':'No']));
  const blob=new Blob(['\uFEFF'+rows.map(r=>r.join(',')).join('\n')],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='fuerza_historial.csv';a.click();
}

// ── MACROS ────────────────────────────────────────────────────
function rMacros(){
  const m=gMacros();
  const peso=parseFloat(m.peso)||0,altura=parseFloat(m.altura)||0,edad=parseInt(m.edad)||40;
  const sexo=m.sexo||'masculino',activ=parseFloat(m.actividad)||1.55,obj=m.objetivo||'hipertrofia';
  let cals=0,prot=0,carbs=0,grasas=0;
  if(peso>0&&altura>0){let tmb=sexo==='masculino'?88.36+(13.4*peso)+(4.8*altura)-(5.7*edad):447.6+(9.2*peso)+(3.1*altura)-(4.3*edad);let tdee=Math.round(tmb*activ);cals=obj==='hipertrofia'?tdee+300:obj==='deficit'?tdee-400:tdee;prot=Math.round(peso*2.2);grasas=Math.round(cals*0.25/9);carbs=Math.round((cals-prot*4-grasas*9)/4);}
  document.getElementById('s-macros').innerHTML=`<div class="section"><div class="sec-title">Calculadora de macros</div>
    <div class="inp-row" style="margin-bottom:7px"><div class="inp-group"><div class="inp-lbl">Peso (kg)</div><input class="macro-inp" type="number" inputmode="decimal" value="${m.peso||''}" placeholder="80" oninput="uM('peso',this.value)"></div><div class="inp-group"><div class="inp-lbl">Altura (cm)</div><input class="macro-inp" type="number" inputmode="numeric" value="${m.altura||''}" placeholder="175" oninput="uM('altura',this.value)"></div></div>
    <div class="inp-row" style="margin-bottom:7px"><div class="inp-group"><div class="inp-lbl">Edad</div><input class="macro-inp" type="number" inputmode="numeric" value="${m.edad||''}" placeholder="40" oninput="uM('edad',this.value)"></div><div class="inp-group"><div class="inp-lbl">Sexo</div><select class="macro-sel" onchange="uM('sexo',this.value)"><option value="masculino" ${sexo==='masculino'?'selected':''}>Masculino</option><option value="femenino" ${sexo==='femenino'?'selected':''}>Femenino</option></select></div></div>
    <div class="inp-row" style="margin-bottom:7px"><div class="inp-group"><div class="inp-lbl">Actividad</div><select class="macro-sel" onchange="uM('actividad',this.value)"><option value="1.2" ${activ==1.2?'selected':''}>Sedentario</option><option value="1.375" ${activ==1.375?'selected':''}>Ligero</option><option value="1.55" ${activ==1.55?'selected':''}>Moderado</option><option value="1.725" ${activ==1.725?'selected':''}>Intenso</option></select></div><div class="inp-group"><div class="inp-lbl">Objetivo</div><select class="macro-sel" onchange="uM('objetivo',this.value)"><option value="hipertrofia" ${obj==='hipertrofia'?'selected':''}>Hipertrofia +300</option><option value="mantenimiento" ${obj==='mantenimiento'?'selected':''}>Mantenimiento</option><option value="deficit" ${obj==='deficit'?'selected':''}>Déficit −400</option></select></div></div>
    ${cals>0?`<div class="macro-grid"><div class="macro-box m-c"><div class="macro-val">${cals.toLocaleString('es-AR')}</div><div class="macro-key">Calorías/día</div></div><div class="macro-box m-p"><div class="macro-val">${prot}g</div><div class="macro-key">Proteína</div></div><div class="macro-box m-k"><div class="macro-val">${carbs}g</div><div class="macro-key">Carbohidratos</div></div><div class="macro-box m-g"><div class="macro-val">${grasas}g</div><div class="macro-key">Grasas</div></div></div><div style="font-size:8px;color:var(--mt);margin-top:8px;text-align:center;letter-spacing:0.5px">HARRIS-BENEDICT · ${(prot/peso).toFixed(1)}G PROTEÍNA/KG</div>`:`<div style="font-size:10px;color:var(--mt);text-align:center;padding:14px 0">Completá peso y altura para calcular.</div>`}
  </div><div style="height:20px"></div>`;
}
function uM(k,v){const m=gMacros();m[k]=v;sMacros(m);rMacros();}

// ── VOZ ───────────────────────────────────────────────────────
const VOZ_PRESETS={jarvis:{pitch:0.88,velocidad:0.88},intercom:{pitch:0.92,velocidad:0.85},robot:{pitch:0.78,velocidad:0.82},radio:{pitch:0.95,velocidad:0.9},deep:{pitch:0.72,velocidad:0.85}};
let vozPreset='jarvis';
function rVoz(){
  const cfg=gVoz();
  const voices=window.speechSynthesis?window.speechSynthesis.getVoices():[];
  const fv=voices.filter(v=>v.lang.toLowerCase().startsWith(cfg.idioma==='es'?'es':'en'));
  document.getElementById('s-voz').innerHTML=`<div class="section">
    <div class="sec-title">Sistema de voz JARVIS</div>
    <canvas id="viz-canvas" class="viz-canvas" width="340" height="40"></canvas>
    <div id="speaking-display" class="speaking-display">Standby...</div>
    <div class="card">
      <div class="card-row"><div><div class="row-label">Voz guía</div><div class="row-desc">J.A.R.V.I.S. voice system</div></div><div class="toggle ${cfg.vozOn?'on':''}" onclick="uV('vozOn',${!cfg.vozOn})"><div class="toggle-dot"></div></div></div>
      <div class="card-row"><div><div class="row-label">Idioma</div><div class="row-desc">${fv.length} voces disponibles</div></div><div class="seg"><button class="seg-btn ${cfg.idioma==='en'?'on':''}" onclick="uVR('idioma','en')">EN</button><button class="seg-btn ${cfg.idioma==='es'?'on':''}" onclick="uVR('idioma','es')">ES</button></div></div>
      <div class="card-row"><div><div class="row-label">Verbosidad</div></div><div class="seg"><button class="seg-btn ${cfg.verbosidad==='esencial'?'on':''}" onclick="uV('verbosidad','esencial')">Esencial</button><button class="seg-btn ${cfg.verbosidad==='completa'?'on':''}" onclick="uV('verbosidad','completa')">Completa</button></div></div>
    </div>
    <div class="sec-title">Preset de efecto</div>
    <div class="preset-chips">${Object.keys(VOZ_PRESETS).map(k=>`<div class="pc ${vozPreset===k?'active':''}" onclick="applyVP('${k}')">${k}</div>`).join('')}</div>
    <div class="sl-row"><div class="sl-lbl">Pitch</div><input type="range" min="0.6" max="1.1" step="0.02" value="${cfg.pitch}" oninput="uVS('pitch',parseFloat(this.value),this)"><div class="sl-val">${cfg.pitch.toFixed(2)}</div></div>
    <div class="sl-row"><div class="sl-lbl">Velocidad</div><input type="range" min="0.6" max="1.4" step="0.05" value="${cfg.velocidad}" oninput="uVS('velocidad',parseFloat(this.value),this)"><div class="sl-val">${cfg.velocidad.toFixed(2)}</div></div>
    <div class="sl-row"><div class="sl-lbl">Volumen</div><input type="range" min="0.1" max="1" step="0.1" value="${cfg.volumen}" oninput="uVS('volumen',parseFloat(this.value),this)"><div class="sl-val">${Math.round(cfg.volumen*100)}%</div></div>
    ${fv.length>0?`<div class="sec-title">Voz base</div><select class="voice-sel" onchange="uV('voiceIdx',parseInt(this.value))"><option value="-1">Automática</option>${fv.map((v,i)=>`<option value="${i}" ${cfg.voiceIdx===i?'selected':''}>${v.name}</option>`).join('')}</select>`:''}
    <div class="sec-title">Probar frases</div>
    <div class="voz-test-grid">
      <button class="voz-test-btn" onclick="testV('inicio')">◈ Inicio<div class="voz-test-sub">Protocolo</div></button>
      <button class="voz-test-btn" onclick="testV('setHecho')">✓ Set done<div class="voz-test-sub">Post-set</div></button>
      <button class="voz-test-btn" onclick="testV('descansando')">◷ Descanso<div class="voz-test-sub">3 minutos</div></button>
      <button class="voz-test-btn" onclick="testV('listo')">▶ Listo<div class="voz-test-sub">Fin descanso</div></button>
      <button class="voz-test-btn" onclick="testV('motivacion')">⚡ Motivación<div class="voz-test-sub">Mid-set</div></button>
      <button class="voz-test-btn" onclick="testV('sesionFin')">◼ Fin sesión<div class="voz-test-sub">Cierre</div></button>
    </div>
    <div class="sec-title">Spotify — Playlists</div>
    ${PLAYLISTS.map(cat=>`<div style="font-size:9px;color:var(--mt);letter-spacing:1px;text-transform:uppercase;margin:8px 0 5px">${cat.cat}</div>${cat.items.map(pl=>`<div class="pl-card" onclick="window.open('https://open.spotify.com/playlist/${pl.id}','_blank')"><div class="pl-icon">♪</div><div class="pl-info"><div class="pl-name">${pl.n}</div><div class="pl-meta">${pl.m}</div></div><div class="pl-arr">▶</div></div>`).join('')}`).join('')}
  </div><div style="height:20px"></div>`;
}
function uV(k,v){const c=gVoz();c[k]=v;sVoz(c);rVoz();}
function uVR(k,v){const c=gVoz();c[k]=v;sVoz(c);setTimeout(rVoz,100);}
function uVS(k,v,el){const c=gVoz();c[k]=v;sVoz(c);const next=el.nextElementSibling;if(next)next.textContent=k==='volumen'?Math.round(v*100)+'%':v.toFixed(2);}
function applyVP(k){const p=VOZ_PRESETS[k];if(!p)return;const c=gVoz();Object.assign(c,p);sVoz(c);vozPreset=k;rVoz();}
function testV(key){const t={inicio:gT('inicio','Press de banca'),setHecho:gT('setHecho'),descansando:gT('descansando',180),listo:gT('listo'),motivacion:gT('motivacion')||(gVoz().idioma==='es'?'Máximo esfuerzo.':'Maximum effort.'),sesionFin:gT('sesionFin')}[key];if(t)speak(t,true);}
if(window.speechSynthesis)window.speechSynthesis.onvoiceschanged=()=>{if(document.getElementById('s-voz')&&document.getElementById('s-voz').style.display!=='none')rVoz();};

// ── NAV ───────────────────────────────────────────────────────
function openSpotify(){const ids=['37i9dQZF1DX76Wlfdnj7AP','37i9dQZF1DWXti3N4Wp5xy','37i9dQZF1DX0GIoC1CKBnL'];window.open('https://open.spotify.com/playlist/'+ids[Math.floor(Math.random()*ids.length)],'_blank');}
const TABS=['perfil','protocolos','biblioteca','sesion','historial','macros','voz'];
function ST(tab){
  TABS.forEach(t=>{document.getElementById('s-'+t).style.display=t===tab?'block':'none';document.getElementById('tab-'+t).className='tab'+(t===tab?' active':'');});
  if(tab==='perfil')rPerfil();if(tab==='protocolos')rProtocolos();if(tab==='biblioteca')rBiblioteca();
  if(tab==='sesion')rSesion();if(tab==='historial')rHistorial();if(tab==='macros')rMacros();if(tab==='voz')rVoz();
}

// ── INIT ──────────────────────────────────────────────────────
function initApp(){
  setSysStatus('ON');
  rPerfil();
}
// Dispara inmediatamente si el DOM ya está listo, sino espera
if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
// Fallback extra para mobile Chrome
window.addEventListener('load', ()=>{
  const perfil = document.getElementById('s-perfil');
  if(perfil && perfil.innerHTML.trim()==='') initApp();
});

