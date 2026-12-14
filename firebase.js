import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
export * from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
export * from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
const app=initializeApp({apiKey:"AIzaSyAZEtWupqwurKKbLpOtc-2LoXn0JRIXjq4",authDomain:"echoapp-a4bdb.firebaseapp.com",projectId:"echoapp-a4bdb",storageBucket:"echoapp-a4bdb.firebasestorage.app",messagingSenderId:"120892075343",appId:"1:120892075343:web:05e5d20ca709781846293a"});
export const auth=getAuth(app),db=getFirestore(app);
