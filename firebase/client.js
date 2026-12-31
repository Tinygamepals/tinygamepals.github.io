// Shared public web app configuration. Each game owns its named Auth session.
window.GameFirebase = (() => {
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const preview = local && new URLSearchParams(location.search).get("firebaseProfiles") === "1";
  return Object.freeze({
    config: Object.freeze({
      enabled: !local || preview,
      emulator: preview ? "http://127.0.0.1:9099" : null,
      firebase: Object.freeze({apiKey:'AIzaSyAB5S2yd9TpSvMfRgu6TmhoKwCcfuoMjzM',authDomain:'tiny-game-pals.firebaseapp.com',projectId:'tiny-game-pals',storageBucket:'tiny-game-pals.firebasestorage.app',messagingSenderId:'816164035449',appId:'1:816164035449:web:e0ee479bc23e25afd06da8'}),
    }),
    loadAuth: () => Promise.all([
      import("https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js"),
    ]),
    loadStore: () => import("https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js"),
  });
})();
