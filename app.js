document.addEventListener('DOMContentLoaded', () => {
  fetch('main.html')
    .then((res) => res.text())
    .then((html) => {
      document.getElementById('app-root').innerHTML = html;

      // Execute any scripts inside main.html
      const scripts = document.getElementById('app-root').querySelectorAll('script');
      scripts.forEach((oldScript) => {
        const newScript = document.createElement('script');
        if (oldScript.src) {
          newScript.src = oldScript.src;
        } else {
          newScript.textContent = oldScript.textContent;
        }
        document.body.appendChild(newScript);
      });
    })
    .catch((err) => {
      console.error('Failed to load main.html:', err);
      document.getElementById('app-root').innerHTML =
        '<p style="color:#f87171;padding:20px;">Ошибка загрузки. Проверьте main.html</p>';
    });
});
