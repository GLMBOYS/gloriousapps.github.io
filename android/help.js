(() => {
  const links = [...document.querySelectorAll('.topic-links a')];
  const guides = links.map(link => document.getElementById(link.hash.slice(1)));

  function select(index) {
    links.forEach((link, i) => {
      link.setAttribute('aria-current', String(index === i));
      guides[i].hidden = index !== i;
    });
  }

  links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(index);
      history.replaceState(null, '', link.hash);
    });
  });

  function sync() {
    select(Math.max(0, links.findIndex(link => link.hash === location.hash)));
  }
  window.addEventListener('hashchange', sync);
  sync();
})();
