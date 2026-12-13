// Clicking a nav link toggles the <details> right after the matching heading
// and closes the other sections. Clicking a <details> directly affects only itself.
const navLinks = [...document.querySelectorAll('nav a')];
const detailsFor = link => document.querySelector(link.hash).nextElementSibling;

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    const clicked = detailsFor(link);
    navLinks.map(detailsFor).forEach(details => {
      details.open = details === clicked && !details.open;
    });
  });
});
