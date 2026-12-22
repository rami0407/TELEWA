// ===== حساب برو: دخول Google وسجل شخصي =====
(function(){
const V='10.12.2',B='https://www.gstatic.com/firebasejs/'+V+'/';
const load=s=>new Promise((r,j)=>{if(document.querySelector('script[src="'+s+'"]'))return r();const e=document.createElement('script');e.src=s;e.onload=r;e.onerror=j;document.head.appendChild(e)});
const today=()=>new Date().toLocaleDateString('en-CA');
let ready=null,user=null,db=null;const subs=[];
function init(){if(ready)return ready;ready=(async()=>{
  if(typeof FIREBASE_CONFIG==='undefined')await load('firebase-config.js');
  await load(B+'firebase-app-compat.js');await load(B+'firebase-auth-compat.js');await load(B+'firebase-firestore-compat.js');
  if(!firebase.apps.length)firebase.initializeApp(FIREBASE_CONFIG);db=firebase.firestore();
  try{await firebase.auth().getRedirectResult()}catch(e){console.warn(e)}
  await new Promise(r=>firebase.auth().onAuthStateChanged(u=>{user=u;localStorage.setItem('pro',u?'1':'0');
    if(u)db.collection('users').doc(u.uid).set({name:u.displayName||'',email:u.email||'',photo:u.photoURL||'',tz:Intl.DateTimeFormat().resolvedOptions().timeZone,seen:firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).catch(()=>{});
    subs.forEach(f=>f(u));r()}));
})();return ready}
async function signIn(){await init();const p=new firebase.auth.GoogleAuthProvider();
  try{await firebase.auth().signInWithPopup(p)}catch(e){if(/popup|operation-not-supported|web-storage/.test(e.code||''))return firebase.auth().signInWithRedirect(p);throw e}}
async function emailIn(email,pass,isNew,name){await init();const A=firebase.auth();
  if(isNew){const c=await A.createUserWithEmailAndPassword(email,pass);if(name)await c.user.updateProfile({displayName:name});return c}
  return A.signInWithEmailAndPassword(email,pass)}
async function resetPass(email){await init();return firebase.auth().sendPasswordResetEmail(email)}
async function signOut(){await init();await firebase.auth().signOut()}
async function log(f){if(localStorage.getItem('pro')!=='1')return;await init();if(!user)return;const d=today(),FV=firebase.firestore.FieldValue,u=db.collection('users').doc(user.uid);
  const x={upd:FV.serverTimestamp()},top={last:d};
  if(f.page){x.pages=FV.arrayUnion(f.page);top.lastRead=d;top.lastReadAt=FV.serverTimestamp()}
  if(f.juz){x.juz=FV.arrayUnion(f.juz);top.lastRead=d;top.lastReadAt=FV.serverTimestamp();top.juzDone=FV.increment(1)}
  if(f.tasbih){x.tasbih=FV.increment(f.tasbih);top.lastTasbih=d;top.lastTasbihAt=FV.serverTimestamp();top.tasbihAll=FV.increment(f.tasbih)}
  try{await u.collection('days').doc(d).set(x,{merge:true});await u.set(top,{merge:true})}catch(e){console.warn('log',e)}}
window.PRO={init,signIn,emailIn,resetPass,signOut,log,onUser:f=>{subs.push(f);if(ready)ready.then(()=>f(user))},get user(){return user},get db(){return db},today};
if(localStorage.getItem('pro')==='1')init();
})();
