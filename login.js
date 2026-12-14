import {auth,db,GoogleAuthProvider,signInWithPopup,reauthenticateWithPopup,onAuthStateChanged,signOut,deleteUser,doc,getDoc,setDoc,deleteDoc,addDoc,getDocs,collection,query,where,serverTimestamp} from "./firebase.js";
const $=id=>document.getElementById(id),gate=$("gate"),say=t=>$("gmsg").textContent=t;
let me=null,photo="";
const step=s=>{$("g1").hidden=s!=1;$("g2").hidden=s!=2;$("account").hidden=s!=0;gate.style.display=s?"flex":"none"};
$("glogin").onclick=()=>{if(!$("agree").checked)return say("Tick the box to continue.");signInWithPopup(auth,new GoogleAuthProvider()).catch(()=>say("Sign-in didn’t finish. Try again."))};
onAuthStateChanged(auth,async u=>{me=u;if(!u){step(1);return}
try{const d=await getDoc(doc(db,"users",u.uid));if(d.exists()){await setDoc(doc(db,"users",u.uid),{lastSeen:serverTimestamp(),email:u.email},{merge:true});step(0)}else{$("gname").value=u.displayName||"";photo=u.photoURL||"";$("gpic").src=photo;step(2)}}catch(e){say("Couldn’t reach the database. Check your connection.")}});
$("gfile").onchange=e=>{const f=e.target.files[0];if(!f)return;const i=new Image(),src=URL.createObjectURL(f);i.onload=()=>{const c=document.createElement("canvas");c.width=c.height=160;const m=Math.min(i.width,i.height);c.getContext("2d").drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,160,160);URL.revokeObjectURL(src);photo=c.toDataURL("image/jpeg",.8);$("gpic").src=photo};i.src=src};
$("gsave").onclick=async()=>{const name=$("gname").value.trim();if(!name)return say("Enter your name.");
try{await setDoc(doc(db,"users",me.uid),{name,email:me.email,photo,joined:serverTimestamp(),lastSeen:serverTimestamp()});say("");step(0)}catch(e){say("Couldn’t save your profile. Try again.")}};
const base=load;
load=function(i){base(i);if(me&&S[i])addDoc(collection(db,"plays"),{uid:me.uid,song:S[i][0].slice(0,200),at:serverTimestamp()}).catch(()=>{})};
$("gout").onclick=()=>{au.pause();signOut(auth)};
$("gdel").onclick=async()=>{if($("gdel").dataset.sure!="1"){$("gdel").dataset.sure="1";$("gdel").textContent="Tap again to delete";return}
try{await reauthenticateWithPopup(me,new GoogleAuthProvider());const p=await getDocs(query(collection(db,"plays"),where("uid","==",me.uid)));await Promise.all(p.docs.map(d=>deleteDoc(d.ref)));await deleteDoc(doc(db,"users",me.uid));au.pause();await deleteUser(me)}catch(e){alert("Couldn’t delete the account. Try again.")}};
