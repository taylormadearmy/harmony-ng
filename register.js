if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
    .then(registration => {
      // Fetch updates on a new launch. Keep the current session on one coherent build.
      if (registration.active && !registration.installing && !registration.waiting) {
        return registration.update();
      }
    })
    .catch(() => { /* An installed remote can reopen while its host is offline. */ });
}
