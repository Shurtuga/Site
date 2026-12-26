const schoolLink = document.querySelector('.school-link');
if (location.protocol === 'file:') {
  schoolLink.href = '../index.html#school';
} else if (location.pathname.endsWith('/index.html')) {
  history.replaceState(null, '', './' + location.search + location.hash);
}
