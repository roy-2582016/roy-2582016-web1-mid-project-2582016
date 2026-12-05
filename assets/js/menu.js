const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

menuBtn.addEventListener('click', () => {
    const isHidden = menu.classList.toggle('hidden');
    menuBtn.setAttribute('aria-expanded', String(!isHidden));
});