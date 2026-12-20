// Optional: replace null with your separate Firebase TEST project's complete web config.
window.ISSL_FIREBASE_OVERRIDE = null;
// Known staging hosts cannot use the production admin UI. This is a client-side
// accident guard, NOT a substitute for Firebase server-side authorization.
window.ISSL_STAGING = location.hostname === 'issl-stream-test.netlify.app' ||
  location.hostname === 'localhost' || location.hostname === '127.0.0.1' ||
  location.pathname.includes('/intra-squad-sunday-league-test/');
window.ISSL_READ_ONLY = window.ISSL_STAGING &&
  (!window.ISSL_FIREBASE_OVERRIDE || window.ISSL_FIREBASE_OVERRIDE.projectId === 'intra-squad-sunday-league');
