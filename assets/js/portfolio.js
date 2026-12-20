const page = document.documentElement;

try {
  if (localStorage.getItem('site-theme') === 'dark') {
    page.classList.add('theme-dark');
  }
} catch {
  // Le navigateur peut bloquer le stockage local.
}

document.addEventListener('DOMContentLoaded', () => {
  const boutonTheme = document.getElementById('theme');
  boutonTheme.setAttribute('aria-pressed', page.classList.contains('theme-dark'));

  boutonTheme.addEventListener('click', () => {
    const modeSombre = page.classList.toggle('theme-dark');
    boutonTheme.setAttribute('aria-pressed', modeSombre);

    try {
      localStorage.setItem('site-theme', modeSombre ? 'dark' : 'light');
    } catch {
      // Dans ce cas, le thème ne change que sur la page en cours.
    }
  });
});
