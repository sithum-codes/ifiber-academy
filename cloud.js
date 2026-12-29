// iFiber login (the same Firebase accounts as iFiber Workspace) and per-person progress in Firestore.
// The web config below is public by design (it is in every Firebase web app); access is controlled by
// firestore.rules in the ifiber.attendance repo: academy/{uid} (own progress) and academyConfig/main.
import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore, doc, getDoc, getDocs, setDoc, collection, serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

const app = initializeApp({
 apiKey: 'AIzaSyDWDbo6MSoaEkAskRkD6P5FViQt2u5N4GQ',
 authDomain: 'ifiber-catalog.firebaseapp.com',
 projectId: 'ifiber-catalog',
 storageBucket: 'ifiber-catalog.firebasestorage.app',
 messagingSenderId: '63157192332',
 appId: '1:63157192332:web:28084d3794ece046721da9'
});
const auth = getAuth(app);
const db = getFirestore(app, 'attendance');
const DOMAIN = 'users.ifiber.lk';
const toEmail = u => {u = String(u || '').trim().toLowerCase(); return u.includes('@') ? u : u + '@' + DOMAIN};
const toUser = e => String(e || '').toLowerCase().endsWith('@' + DOMAIN) ? e.slice(0, -DOMAIN.length - 1) : (e || '');

let me = null; // {uid, email, username, name, role}
async function profile(u){
 const email = (u.email || '').toLowerCase(); let m = null;
 try{const s = await getDoc(doc(db, 'members', email)); m = s.exists() ? s.data() : null}catch(e){}
 const role = !m || m.active !== true ? 'none' : m.role === 'owner' ? 'superuser' : m.role;
 return {uid: u.uid, email, username: toUser(email), name: (m && m.name) || u.displayName || toUser(email), role};
}

window.IFA_CLOUD = {
 get me(){return me},
 onUser(cb){return onAuthStateChanged(auth, async u => {me = u ? await profile(u) : null; cb(me)})},
 async signIn(username, password){await signInWithEmailAndPassword(auth, toEmail(username), password)},
 signOut(){return signOut(auth)},
 async load(){const s = await getDoc(doc(db, 'academy', me.uid)); if(!s.exists()) return null; try{return JSON.parse(s.data().data)}catch(e){return null}},
 async save(p){await setDoc(doc(db, 'academy', me.uid), {name: String(me.name).slice(0, 80), username: String(me.username).slice(0, 120), data: JSON.stringify(p), updatedAt: serverTimestamp()})},
 async team(){
  const q = await getDocs(collection(db, 'academy')); const out = [];
  q.forEach(d => {let p = null; try{p = JSON.parse(d.data().data)}catch(e){} out.push({uid: d.id, name: d.data().name, username: d.data().username, p})});
  return out;
 },
 async config(){try{const s = await getDoc(doc(db, 'academyConfig', 'main')); return s.exists() ? s.data() : {hiddenSkills: ['ow']}}catch(e){return {hiddenSkills: ['ow']}}},
 async setConfig(c){await setDoc(doc(db, 'academyConfig', 'main'), {hiddenSkills: c.hiddenSkills, updatedAt: serverTimestamp()})}
};
dispatchEvent(new Event('ifa-cloud'));
