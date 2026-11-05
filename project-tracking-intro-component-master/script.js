const menuButton = document.querySelector('button');
const mobileMenu = document.querySelector('aside');

menuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});