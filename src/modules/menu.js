const menu = () => {
    const menuBtn = document.querySelector('.menu');
    const menu = document.querySelector('menu');
    const closeBtn = menu.querySelector('.close-btn');
    const menuItems = menu.querySelectorAll('ul>li>a');
    const screenWidth = window.screen.width;

    const handleMenu = () => {
        if (screenWidth <= 768) {
            if (!menu.style.transform) {
                menu.style.transform = 'translateX(0)';
            } else {
                menu.style.transform = '';
            }
        } else {
            menu.classList.toggle('active-menu')
        }
    }

    menuBtn.addEventListener('click', handleMenu)

    closeBtn.addEventListener('click', handleMenu)

    menuItems.forEach((elem) => {
        elem.addEventListener('click', handleMenu)
    })


}

export default menu