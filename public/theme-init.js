(function() {
  const html = document.documentElement;
  const theme = localStorage.getItem('hs_theme') || 'auto';

  const isLightOrAuto = theme === 'light' || 
    (theme === 'auto' && !window.matchMedia('(prefers-color-scheme: dark)').matches);

  const isDarkOrAuto = theme === 'dark' || 
    (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  if (isLightOrAuto && html.classList.contains('dark')) html.classList.remove('dark');
  else if (isDarkOrAuto && html.classList.contains('light')) html.classList.remove('light');
  else if (isDarkOrAuto && !html.classList.contains('dark')) html.classList.add('dark');
  else if (isLightOrAuto && !html.classList.contains('light')) html.classList.add('light');
})();
    