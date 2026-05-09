const scroll = () => {
    const arrowBtn = document.querySelector('main>a');
    const menuItems = document.querySelectorAll('menu>ul>li>a');
    const arrayBtns = [arrowBtn, ...menuItems];

    const headers = document.querySelectorAll('body>div>.container');
    const arrayHeaders = [];

    //избавился от лишнего контейнера
    headers.forEach((elem, index) => {
        if (index !== 3) {
            arrayHeaders.push(elem);
        }
    })

    // первые две кнопки переносят на первый блок
    arrayBtns.forEach((btn, index) => {
        btn.addEventListener('click', (event) => {
            event.preventDefault();
            if (index === 0 || index === 1) {
                arrayHeaders[0].scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                })
            } else {
                arrayHeaders[index - 1].scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                })
            }

        })
    })

}

export default scroll