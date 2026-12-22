const bar = document.querySelector('.bar');
const hero = document.querySelector('.hero');
const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
const links = [...navigation.querySelectorAll('a')];
const sections = links.map(link => document.getElementById(link.hash.slice(1)));
const contact = document.querySelector('#contact');

function toggleMenu(open) {
  bar.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menu.addEventListener('click', () => toggleMenu(!bar.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
bar.addEventListener('focusout', event => {
  if (event.relatedTarget && !bar.contains(event.relatedTarget)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && bar.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
  if (event.key === 'Tab' && bar.classList.contains('open')) {
    if (event.target === menu && !event.shiftKey) {
      event.preventDefault();
      links[0].focus();
    } else if (event.target === links[0] && event.shiftKey) {
      event.preventDefault();
      toggleMenu(false);
      menu.focus();
    } else if (event.target === links.at(-1) && !event.shiftKey) {
      toggleMenu(false);
    }
  }
});
window.matchMedia('(max-width:860px)').addEventListener('change', () => toggleMenu(false));

function updateBar() {
  const pinned = hero.getBoundingClientRect().bottom < 75;
  if (bar.classList.contains('pinned') !== pinned) {
    toggleMenu(false);
    bar.classList.toggle('pinned', pinned);
  }
  const threshold = Math.max(120, innerHeight * .24);
  const current = contact.getBoundingClientRect().top < innerHeight * .6 ? -1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
updateBar();
window.addEventListener('scroll', updateBar, {passive:true});
window.addEventListener('resize', updateBar);

const copy = document.querySelector('.copy');
const email = document.querySelector('.email a');
const message = document.querySelector('.email [role=status]');
let reset;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      message.textContent = 'Email address copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      message.textContent = 'Email selected. Use your device’s copy command.';
    }
    clearTimeout(reset);
    reset = setTimeout(() => { message.textContent = ''; }, 3500);
  });
}
