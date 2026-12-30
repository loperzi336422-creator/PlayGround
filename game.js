import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js';

const $ = (id) => document.getElementById(id);
const tr = {
  en:{live:'LIVE MATCH',you:'YOU',rivals:'RIVALS',ranked:'ARCADE MATCH · 1V1',boost:'BOOST',eyebrow:'THE ARENA IS YOURS',title1:'KICK',title2:'IT INTO',title3:'OVERDRIVE',intro:'Rocket-powered cars. One giant ball. No brakes.<br>Score more goals before the clock runs out.',play:'PLAY MATCH',ready:'1V1 ARCADE · READY WHEN YOU ARE',drive:'DRIVE',jump:'JUMP',fulltime:'FULL TIME',rematch:'The crowd wants a rematch.',rematchBtn:'REMATCH',back:'BACK TO MENU',ballcam:'BALL CAM',kickoff:'KICKOFF IN 3',connection:'CONNECTED',scored:'GOAL!',kickoffText:'KICKOFF IN',win:'VICTORY!',lose:'NICE TRY',draw:'IT’S A DRAW',clock:'TIME!',paused:'PAUSED'},
  pt:{live:'PARTIDA AO VIVO',you:'VOCÊ',rivals:'RIVAIS',ranked:'PARTIDA ARCADE · 1V1',boost:'TURBO',eyebrow:'A ARENA É SUA',title1:'ACELERE',title2:'ATÉ O',title3:'LIMITE',intro:'Carros-foguete. Uma bola gigante. Sem freios.<br>Marque mais gols antes que o tempo acabe.',play:'JOGAR PARTIDA',ready:'ARCADE 1V1 · A ARENA TE ESPERA',drive:'DIRIGIR',jump:'PULAR',fulltime:'FIM DE JOGO',rematch:'A torcida quer revanche.',rematchBtn:'REVANCHE',back:'VOLTAR AO MENU',ballcam:'CÂMERA DA BOLA',kickoff:'SAÍDA EM 3',connection:'CONECTADO',scored:'GOL!',kickoffText:'SAÍDA EM',win:'VITÓRIA!',lose:'QUASE LÁ',draw:'EMPATE',clock:'TEMPO!',paused:'PAUSADO'},
  es:{live:'PARTIDO EN VIVO',you:'TÚ',rivals:'RIVALES',ranked:'PARTIDO ARCADE · 1V1',boost:'TURBO',eyebrow:'LA ARENA ES TUYA',title1:'ACELERA',title2:'HASTA EL',title3:'LÍMITE',intro:'Coches cohete. Un balón gigante. Sin frenos.<br>Marca más goles antes de que se acabe el tiempo.',play:'JUGAR PARTIDO',ready:'ARCADE 1V1 · LA ARENA TE ESPERA',drive:'CONDUCIR',jump:'SALTAR',fulltime:'FINAL DEL PARTIDO',rematch:'La afición pide revancha.',rematchBtn:'REVANCHA',back:'VOLVER AL MENÚ',ballcam:'CÁMARA DEL BALÓN',kickoff:'SAQUE EN 3',connection:'CONECTADO',scored:'¡GOL!',kickoffText:'SAQUE EN',win:'¡VICTORIA!',lose:'CASI',draw:'EMPATE',clock:'¡TIEMPO!',paused:'PAUSA'}
};
let language='en';
const setLanguage = (lang) => {
  language=lang;
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(tr[lang][key])el.innerHTML=tr[lang][key]});
  $('lang-btn').textContent=lang==='en'?'ES':lang==='es'?'PT':'EN';
};
$('lang-btn').addEventListener('click',()=>setLanguage(language==='en'?'es':language==='es'?'pt':'en'));

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9bd9e8);
scene.fog=new THREE.Fog(0x9bd9e8,48,105);
const camera=new THREE.PerspectiveCamera(54,innerWidth/innerHeight,.1,180);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
$('viewport').prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd7f8ff,0x29615f,2.1));
const sun=new THREE.DirectionalLight(0xfff2d5,3.2);sun.position.set(-18,34,-8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-35;sun.shadow.camera.right=35;sun.shadow.camera.top=35;sun.shadow.camera.bottom=-35;scene.add(sun);
const mat=(color,rough=.7,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
const mats={turf:mat(0x2d9a83),turf2:mat(0x319f87),line:mat(0xc3f0d9,.55),dark:mat(0x163342),navy:mat(0x102a3a),blue:mat(0x1d94d3,.32,.12),blueLight:mat(0x73ddf6,.3),orange:mat(0xff7048,.32,.12),orangeLight:mat(0xffc15b,.3),rubber:mat(0x17232b),rim:mat(0x87d9e7,.3,.45),white:mat(0xf7fbf1,.35),gold:mat(0xffd05e,.35,.15),stand:mat(0x245262),net:mat(0x79dce8,.45,.1)};
function box(parent,w,h,d,material,x,y,z,bevel=0){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;}
function ballMesh(parent,r,material,x=0,y=0,z=0){const m=new THREE.Mesh(new THREE.SphereGeometry(r,24,16),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function cylinder(parent,r1,r2,h,material,x,y,z,rx=0,ry=0,rz=0){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,12),material);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=true;parent.add(m);return m;}
function arena(){
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(33,55),mats.turf);floor.rotation.x=-Math.PI/2;floor.position.y=-.12;floor.receiveShadow=true;scene.add(floor);
  for(let i=0;i<10;i++){const z=-24.75+i*5.5;box(scene,32,.012,5.48,i%2?mats.turf:mats.turf2,0,-.108,z);}
  // Crisp painted field marks.
  const line=(w,d,x,z)=>box(scene,w,.025,d,mats.line,x,-.085,z);
  line(.14,48,0,0);line(30,.15,0,0);line(30,.15,0,-24);line(30,.15,0,24);line(.15,48,-15,0);line(.15,48,15,0);
  const circle=new THREE.Mesh(new THREE.TorusGeometry(5.2,.075,6,80),mats.line);circle.rotation.x=Math.PI/2;circle.position.y=-.07;scene.add(circle);
  ballMesh(scene,.22,mats.line,0,-.07,0);
  for(const z of [-18,18]){const arc=new THREE.Mesh(new THREE.TorusGeometry(4,.07,6,48,Math.PI),mats.line);arc.rotation.set(Math.PI/2,0,z<0?Math.PI:0);arc.position.set(0,-.06,z);scene.add(arc);}
  // Boundary walls and playful stadium seating.
  box(scene,32,1.3,.55,mats.dark,0,.4,-27.5);box(scene,32,1.3,.55,mats.dark,0,.4,27.5);
  box(scene,.55,1.3,54,mats.dark,-16,.4,0);box(scene,.55,1.3,54,mats.dark,16,.4,0);
  for(let side of [-1,1]){
    box(scene,1,3,56,mats.stand,side*18,1.1,0);box(scene,1.5,2.2,56,mats.navy,side*19,3.4,0);
    for(let row=0;row<5;row++){const stripe=mat(row%2?0x2d7582:0x286675);box(scene,1.2,.16,54,stripe,side*(17.3+row*.43),2.05+row*.38,0);}
  }
  for(let end of [-1,1]){
    // Goal mouth frame at either end.
    const gz=end*24.8,goalMat=end<0?mats.orangeLight:mats.blueLight;
    box(scene,8,.35,.35,goalMat,0,.4,gz);box(scene,.35,3.8,.35,goalMat,-4,2.2,gz);box(scene,.35,3.8,.35,goalMat,4,2.2,gz);
    box(scene,7.8,2.7,.12,mats.net,0,1.8,gz+end*.55);
    for(let k=-3;k<=3;k++)box(scene,.035,2.7,.025,mats.white,k,1.8,gz+end*.49);
    for(let y=0;y<4;y++)box(scene,8,.025,.025,mats.white,0,.55+y*.7,gz+end*.49);
    box(scene,32,1.2,.5,mats.dark,0,.4,end*27.5);
    // goal-area accent panels
    const stripe=box(scene,9,.035,.16,goalMat,0,.035,end*20);stripe.material=goalMat;
  }
  // Stylized floodlight poles.
  for(const x of [-16,16])for(const z of [-24,24]){cylinder(scene,.14,.22,12,mats.dark,x,6,z);box(scene,2.2,.3,.55,mats.white,x,12,z);for(let n=-1;n<=1;n++)ballMesh(scene,.18,mat(0xfff2b8,.25),x+n*.55,11.8,z);}
  // Low-poly clouds and distant pennants for a toy-box stadium feel.
  const cloudMat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:.65});
  for(let i=0;i<11;i++){const x=((i*17)%42)-21,z=((i*23)%74)-37;const c=new THREE.Group();c.position.set(x,14+(i%3)*1.5,z);for(let j=0;j<3;j++)ballMesh(c,.8+(j%2)*.35,cloudMat,(j-1)*.8,Math.sin(j)*.25,0);scene.add(c);}
  for(let i=0;i<12;i++){const z=-24+i*4.4;const flag=box(scene,.1,1.5,.1,mats.gold,-17.1,4.2,z);const pennant=new THREE.Mesh(new THREE.ConeGeometry(.42,.85,3),i%2?mats.blueLight:mats.orangeLight);pennant.position.set(-17.2,4.55,z);pennant.rotation.z=-Math.PI/2;scene.add(pennant);}
  // Boost pickup pads around the sidelines.
  for(const x of [-11.5,11.5])for(const z of [-18,-9,0,9,18]){const pad=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,.08,16),mats.gold);pad.position.set(x,.04,z);scene.add(pad);const glow=new THREE.Mesh(new THREE.TorusGeometry(.62,.06,6,24),mats.orangeLight);glow.rotation.x=Math.PI/2;glow.position.set(x,.1,z);scene.add(glow);}
}
arena();

function createCar(color,accent){
  const root=new THREE.Group();const body=new THREE.Group();root.add(body);root.userData.body=body;
  const shell=mat(color,.3,.12), trim=mat(accent,.34,.14);
  const chassis=box(body,1.75,.48,2.8,shell,0,.63,0);chassis.geometry=new THREE.BoxGeometry(1.75,.48,2.8);
  const hood=box(body,1.58,.22,.85,shell,0,.91,-.88);
  const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.2,.6,1.1),mat(0x153b4a,.26,.16));cabin.position.set(0,1.13,.14);cabin.castShadow=true;body.add(cabin);
  const roof=box(body,1.12,.13,.8,shell,0,1.47,.14);
  const windshield=new THREE.Mesh(new THREE.BoxGeometry(1.05,.42,.045),mat(0x9beaff,.18,.3));windshield.position.set(0,1.19,-.42);windshield.rotation.x=-.25;body.add(windshield);
  box(body,1.95,.13,.34,trim,0,.57,1.24); // rear spoiler
  for(const x of [-.67,.67])box(body,.11,.39,.12,trim,x,.77,1.17);
  for(const x of [-.62,.62]){
    box(body,.38,.16,.13,mats.gold,x,.71,-1.34);
    const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.26,16),mats.rubber);wheel.rotation.z=Math.PI/2;wheel.position.set(x*1.35,.39,-.83);wheel.castShadow=true;body.add(wheel);
    const hub=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.275,12),mats.rim);hub.rotation.z=Math.PI/2;hub.position.copy(wheel.position);body.add(hub);
    const wheelB=wheel.clone();wheelB.position.z=.86;body.add(wheelB);const hubB=hub.clone();hubB.position.z=.86;body.add(hubB);
  }
  // Little bright exhausts
  for(const x of [-.43,.43]){cylinder(body,.12,.17,.22,trim,x,.54,1.47,Math.PI/2);}
  root.position.y=0;scene.add(root);return root;
}
const player=createCar(0x178dc4,0x61e2ef);player.position.set(0,0,15);player.rotation.y=0;
const rival=createCar(0xf05e3f,0xffc05c);rival.position.set(0,0,-15);rival.rotation.y=Math.PI;
const ballGroup=new THREE.Group();const ballMat=mat(0xf6f0dc,.34,.08);const ball=ballMesh(ballGroup,1.15,ballMat,0,0,0);scene.add(ballGroup);
// Orange/cyan panels make the ball easy to read while it spins.
for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(1.155,.06,6,32),i%2?mats.blueLight:mats.orangeLight);ring.rotation.set(Math.PI/2,i*Math.PI/3,0);ballGroup.add(ring);}
for(let i=0;i<8;i++){const patch=new THREE.Mesh(new THREE.CircleGeometry(.17,6),i%2?mats.blueLight:mats.orangeLight);patch.position.set(Math.sin(i*2.4)*.83,Math.cos(i*1.8)*.72,Math.sin(i*1.1)*.8);patch.lookAt(patch.position.clone().multiplyScalar(2));ballGroup.add(patch);}
const shadow=new THREE.Mesh(new THREE.CircleGeometry(1.35,32),new THREE.MeshBasicMaterial({color:0x052a32,transparent:true,opacity:.2,depthWrite:false}));shadow.rotation.x=-Math.PI/2;scene.add(shadow);

const input={};let boost=100,score=[0,0],timeLeft=120,state='menu',kickoff=3,gameTime=0,ballVel=new THREE.Vector3(),playerVel=new THREE.Vector3(),rivalVel=new THREE.Vector3(),jumpVel=0,soundOn=false,audioCtx=null,lastGoal=0,prev=performance.now(),frameCount=0,fpsTime=0;
const keysMap={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d',' ':'space',Shift:'shift'};
window.addEventListener('keydown',e=>{const k=keysMap[e.key]||e.key.toLowerCase();input[k]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if(e.key==='Escape'&&state==='playing'){state='paused';showToast(tr[language].paused);}});
window.addEventListener('keyup',e=>{input[keysMap[e.key]||e.key.toLowerCase()]=false;});
window.addEventListener('blur',()=>Object.keys(input).forEach(k=>input[k]=false));
document.querySelectorAll('.mobile-controls button').forEach(button=>{const key=button.dataset.key;const down=e=>{e.preventDefault();input[key]=true;};const up=e=>{e.preventDefault();input[key]=false;};button.addEventListener('pointerdown',down);button.addEventListener('pointerup',up);button.addEventListener('pointercancel',up);button.addEventListener('pointerleave',up);});
function beep(freq=360,duration=.11,type='sine'){if(!soundOn)return;try{audioCtx ||= new AudioContext();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.08,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+duration);}catch{}}
$('sound-btn').addEventListener('click',()=>{soundOn=!soundOn;$('sound-btn').textContent=soundOn?'♫':'♩';if(soundOn)beep(520,.08);});
function showToast(text){$('toast').textContent=text;$('toast').classList.remove('hidden');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>$('toast').classList.add('hidden'),1050);}
function showGameHud(on){$('scoreboard').classList.toggle('hidden',!on);$('boost-panel').classList.toggle('hidden',!on);$('match-tag').classList.toggle('hidden',!on);$('mobile-controls').style.display=on?'flex':'';}
function resetPositions(){player.position.set(0,0,15);player.rotation.set(0,0,0);rival.position.set(0,0,-15);rival.rotation.set(0,Math.PI,0);playerVel.set(0,0,0);rivalVel.set(0,0,0);ballGroup.position.set(0,1.2,0);ballVel.set(0,0,0);jumpVel=0;boost=100;}
function startMatch(){score=[0,0];timeLeft=120;kickoff=3;gameTime=0;resetPositions();$('score-left').textContent='0';$('score-right').textContent='0';$('menu-screen').classList.add('hidden');$('result-screen').classList.add('hidden');showGameHud(true);state='playing';showToast(`${tr[language].kickoffText} 3`);}
$('play-btn').addEventListener('click',startMatch);$('rematch-btn').addEventListener('click',startMatch);$('menu-btn').addEventListener('click',()=>{state='menu';$('result-screen').classList.add('hidden');$('menu-screen').classList.remove('hidden');showGameHud(false);resetPositions();});
function finish(){state='result';$('result-screen').classList.remove('hidden');const title=score[0]>score[1]?tr[language].win:score[0]<score[1]?tr[language].lose:tr[language].draw;$('result-title').textContent=title;$('result-score').textContent=`${score[0]}  —  ${score[1]}`;showGameHud(false);}
function scoreGoal(team){if(performance.now()-lastGoal<1400)return;lastGoal=performance.now();score[team]++;$('score-left').textContent=score[0];$('score-right').textContent=score[1];showToast(tr[language].scored);beep(team===0?620:270,.28,'triangle');resetPositions();kickoff=2.2;}
function moveCar(car,vel,dt,playerControlled){let throttle=0,turn=0;
  if(playerControlled){throttle=(input.w?1:0)-(input.s?1:0);turn=(input.d?1:0)-(input.a?1:0);}
  else{
    const toBall=new THREE.Vector3(ballGroup.position.x-car.position.x,0,ballGroup.position.z-car.position.z);const desired=Math.atan2(-toBall.x,-toBall.z);let diff=THREE.MathUtils.euclideanModulo(desired-car.rotation.y+Math.PI,Math.PI*2)-Math.PI;turn=THREE.MathUtils.clamp(diff*1.45,-1,1);throttle=toBall.length()>3?.84:.2;if(toBall.length()<4)throttle=1;
  }
  const forward=new THREE.Vector3(-Math.sin(car.rotation.y),0,-Math.cos(car.rotation.y));const speed=vel.dot(forward);const turnFactor=THREE.MathUtils.clamp(Math.abs(speed)/4,.2,1.05);car.rotation.y-=turn*dt*(playerControlled?2.45:1.75)*turnFactor*Math.sign(speed||1);
  const boosting=playerControlled&&input.shift&&boost>0&&throttle>=0;
  if(playerControlled){if(boosting){boost=Math.max(0,boost-34*dt);vel.addScaledVector(forward,27*dt);}else boost=Math.min(100,boost+8*dt);}
  vel.addScaledVector(forward,throttle*(playerControlled?14:10)*dt);const max=boosting?22:playerControlled?14:9.5;if(vel.length()>max)vel.setLength(max);vel.multiplyScalar(Math.pow(playerControlled?.986:.977,dt*60));
  car.position.addScaledVector(vel,dt);car.position.x=THREE.MathUtils.clamp(car.position.x,-14.5,14.5);car.position.z=THREE.MathUtils.clamp(car.position.z,-23.8,23.8);
  const body=car.userData.body;body.position.y=Math.max(0,car.position.y);body.rotation.z=THREE.MathUtils.lerp(body.rotation.z,-turn*.075,.11);
  return {forward,speed,boosting};
}
function collideCarBall(car,vel,strength){const dx=ballGroup.position.x-car.position.x,dz=ballGroup.position.z-car.position.z;const len=Math.hypot(dx,dz);if(len<2.8&&ballGroup.position.y<3){const nx=dx/(len||1),nz=dz/(len||1);const impact=Math.max(0,vel.x*nx+vel.z*nz);ballVel.x+=nx*(4+impact*strength);ballVel.z+=nz*(4+impact*strength);ballVel.y=Math.max(ballVel.y,2.1+Math.min(4,impact*.32));ballGroup.position.x=car.position.x+nx*2.85;ballGroup.position.z=car.position.z+nz*2.85;beep(240+Math.min(400,impact*30),.07,'square');}}
function physics(dt){
 const playerDrive=moveCar(player,playerVel,dt,true);moveCar(rival,rivalVel,dt,false);collideCarBall(player,playerVel,1.8);collideCarBall(rival,rivalVel,1.5);
 if(input.space&&player.position.y<.03){jumpVel=8.5;input.space=false;}
 if(player.position.y>0||jumpVel>0){player.position.y+=jumpVel*dt;jumpVel-=19*dt;if(player.position.y<0){player.position.y=0;jumpVel=0;}}
 ballVel.y-=9.8*dt;ballGroup.position.addScaledVector(ballVel,dt);if(ballGroup.position.y<1.15){ballGroup.position.y=1.15;if(ballVel.y<-.6)ballVel.y*=-.68;else ballVel.y=0;ballVel.x*=.994;ballVel.z*=.994;}
 // Side walls always bounce. End walls open into goal mouths.
 if(Math.abs(ballGroup.position.x)>14.4){ballGroup.position.x=Math.sign(ballGroup.position.x)*14.4;ballVel.x*=-.72;}
 if(ballGroup.position.z<-26&&Math.abs(ballGroup.position.x)<4.1&&ballGroup.position.y<4.2){scoreGoal(0);}
 else if(ballGroup.position.z>26&&Math.abs(ballGroup.position.x)<4.1&&ballGroup.position.y<4.2){scoreGoal(1);}
 else if(Math.abs(ballGroup.position.z)>25.8){ballGroup.position.z=Math.sign(ballGroup.position.z)*25.8;ballVel.z*=-.72;}
 ballVel.multiplyScalar(Math.pow(.999,dt*60));ballGroup.rotation.x+=ballVel.z*dt/1.15;ballGroup.rotation.z-=ballVel.x*dt/1.15;
 shadow.position.set(ballGroup.position.x,.015,ballGroup.position.z);shadow.scale.setScalar(1+Math.max(0,ballGroup.position.y-1.15)*.1);shadow.material.opacity=Math.max(.07,.22-(ballGroup.position.y-1.15)*.035);
 const t=performance.now()*.001;const target=new THREE.Vector3(player.position.x+Math.sin(player.rotation.y)*9,5.2+player.position.y*.5,player.position.z+Math.cos(player.rotation.y)*9);camera.position.lerp(target,1-Math.exp(-dt*3.1));const look=new THREE.Vector3(player.position.x+playerDrive.forward.x*4,1.2+player.position.y*.25,player.position.z+playerDrive.forward.z*4);camera.lookAt(look);camera.fov=THREE.MathUtils.lerp(camera.fov,playerDrive.boosting?58:54,.08);camera.updateProjectionMatrix();
 if(state==='playing'){if(kickoff>0){kickoff-=dt;if(kickoff<=0){showToast('GO!');beep(700,.2,'triangle');}else if(Math.floor(kickoff)!==Math.floor(kickoff+dt))showToast(`${tr[language].kickoffText} ${Math.ceil(kickoff)}`);}else{timeLeft-=dt;if(timeLeft<=0){timeLeft=0;finish();beep(180,.5,'triangle');}const mins=Math.floor(timeLeft/60),secs=Math.floor(timeLeft%60);$('match-clock').textContent=`${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;$('status-text').textContent=kickoff>0?`${tr[language].kickoffText} ${Math.ceil(kickoff)}`:tr[language].connection;}}
 $('boost-fill').style.width=`${boost}%`;$('boost-value').textContent=Math.round(boost);
}
// Floating arena camera for the title screen, then a soft chase cam in the match.
function animate(now){requestAnimationFrame(animate);const dt=Math.min(.04,(now-prev)/1000||.016);prev=now;frameCount++;fpsTime+=dt;if(fpsTime>.5){$('fps').textContent=Math.round(frameCount/fpsTime);frameCount=0;fpsTime=0;}
 if(state==='playing'){physics(dt);gameTime+=dt;}else{const t=now*.00018;camera.position.set(Math.sin(t)*23,17,Math.cos(t)*30);camera.lookAt(0,0,0);ballGroup.position.y=1.3+Math.sin(now*.0018)*.22;ballGroup.rotation.y+=dt*.32;player.rotation.y=Math.sin(now*.0003)*.035;}
 renderer.render(scene,camera);
}
requestAnimationFrame(animate);
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));});
$('loading').classList.add('done');setTimeout(()=>$('loading').remove(),450);
setLanguage('en');resetPositions();showGameHud(false);
