const openMenu =document.getElementById('hamburger');
const menu = document.querySelector('aside');
const closeMenu = document.getElementById('closeMenu')

openMenu.addEventListener('click', () => {
   menu.classList.toggle('hidden'); 
});

closeMenu.addEventListener('click', () => {
   menu.classList.toggle('hidden'); 
});