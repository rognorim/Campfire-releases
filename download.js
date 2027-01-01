// Кнопка «Скачать» ведёт прямо на установщик Campfire-Setup из последнего выпуска.
// Если GitHub не ответил, остаётся прямая ссылка из index.html.
fetch("https://api.github.com/repos/rognorim/Campfire-releases/releases/latest")
  .then(r => r.ok ? r.json() : Promise.reject(r.status))
  .then(release => {
    const file = release.assets.find(a => /^Campfire-Setup.*\.exe$/.test(a.name));
    if (file) for (const a of document.querySelectorAll("a[data-dl]")) a.href = file.browser_download_url;
  })
  .catch(() => {});
