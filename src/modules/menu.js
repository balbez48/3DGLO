const menu = () => {
    const menuBtn = document.querySelector('.menu');
    const menu = document.querySelector('menu');
    const closeBtn = menu.querySelector('.close-btn');
    const menuItems = menu.querySelectorAll('ul>li>a');
    const body = document.querySelector('body')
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

    menu.addEventListener('click', (e) => {
        if (e.target.closest('.close-btn') || e.target.closest('a')) {
            handleMenu();
        }

    })

    menuBtn.addEventListener('click', handleMenu)

}

export default menu