const nav = document.querySelector('nav');
const links = nav.querySelector('.links');
document.addEventListener('DOMContentLoaded', () => {
    nav.addEventListener('click', () => {
        links.classList.toggle('expanded');
    });
    document.addEventListener('click', (event) => {
        if(!nav.contains(event.target)) {
            links.classList.remove('expanded');
        }
    });
});
