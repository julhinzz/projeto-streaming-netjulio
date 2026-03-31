(function(){
  const KEY = 'theme';
  const btn = document.getElementById('theme-toggle');
  if(!btn) return;

  function apply(theme){
    if(theme === 'light'){
      document.documentElement.setAttribute('data-theme','light');
      btn.textContent = '☀️';
      btn.setAttribute('aria-pressed','true');
      btn.setAttribute('aria-label','Modo claro ativado. Alternar para escuro');
    } else {
      document.documentElement.removeAttribute('data-theme');
      btn.textContent = '🌙';
      btn.setAttribute('aria-pressed','false');
      btn.setAttribute('aria-label','Modo escuro ativado. Alternar para claro');
    }
  }

  const saved = localStorage.getItem(KEY);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved ? saved : (prefersDark ? 'dark' : 'light');
  apply(initial);

  btn.addEventListener('click', function(){
    const currentIsLight = document.documentElement.getAttribute('data-theme') === 'light';
    const next = currentIsLight ? 'dark' : 'light';
    apply(next);
    try{ localStorage.setItem(KEY, next); } catch(e){}
  });
})();
