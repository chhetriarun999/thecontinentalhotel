try {
  if (sessionStorage.getItem('continental-confirmed')==='true') {
    document.getElementById('confirmation-title').textContent='Demo booking complete';
    sessionStorage.removeItem('continental-confirmed');
  }
} catch { /* Default demonstration message is available without storage. */ }
