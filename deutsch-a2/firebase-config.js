/* Firebase web config (public by design; access is controlled by Firestore rules).
   Set to null to keep progress only in this browser. */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyC3vRv-rLSSE6hakJeomyCDo2pY7A_37zA",
  authDomain: "deutsch-a2-18d0e.firebaseapp.com",
  projectId: "deutsch-a2-18d0e",
  storageBucket: "deutsch-a2-18d0e.firebasestorage.app",
  messagingSenderId: "283194113922",
  appId: "1:283194113922:web:dae49760cd10e750c4d99b"
};
window.A2_PEOPLE = ['Sushil', 'Jenisha'];
/* login usernames → display names */
window.A2_USERS = { sushil1: 'Sushil', jenisha1: 'Jenisha', teacher1: 'Teacher' };
/* guest logins: own empty progress, never on the shared board, never see the board */
window.A2_GUESTS = ['Teacher'];
