const target = new URL(document.getElementById('destination').href);
// Preserve only non-sensitive room selection on the legacy home page.
if (location.pathname.endsWith('/Hotel-main-page.html')) {
  const room = new URLSearchParams(location.search).get('roomtype');
  if (['King','Queen','PSuit'].includes(room)) target.searchParams.set('roomtype',room);
  if (location.hash === '#form') target.hash = 'form';
}
location.replace(target.href);
