const slider = () => {
    const sliderBlock = document.querySelector('.portfolio-content');
    const slides = document.querySelectorAll('.portfolio-item');
    let dots = document.querySelectorAll('.dot')
    const timeInterval = 2000;
    const listDots = document.querySelector('.portfolio-dots')

    let currrentSlide = 0;
    let interval = 0;

    const addDots = (len) => {
        listDots.innerHTML = '';
        for (let i = 0; i < len; i++) {
            const elem = document.createElement('li');
            elem.className = 'dot'
            if (i === 0) {
                elem.classList.add('dot-active');
            }
            listDots.append(elem);
        }
        dots = listDots.querySelectorAll('.dot')
    }

    const prevSlide = (elems, index, strClass) => {
        elems[index].classList.remove(strClass);
    }

    const nextSlide = (elems, index, strClass) => {
        elems[index].classList.add(strClass);
    }

    const autoSlide = () => {
        prevSlide(slides, currrentSlide, 'portfolio-item-active');
        prevSlide(dots, currrentSlide, 'dot-active');
        currrentSlide++;
        if (currrentSlide >= slides.length) currrentSlide = 0;

        nextSlide(slides, currrentSlide, 'portfolio-item-active');
        nextSlide(dots, currrentSlide, 'dot-active');
    }

    const startSlide = (timer = 1500) => {
        interval = setInterval(autoSlide, timer)
    }

    const stopSlide = () => {
        clearInterval(interval);
    }

    sliderBlock.addEventListener('click', (e) => {
        e.preventDefault();

        if (!e.target.matches('.dot, .portfolio-btn')) return

        prevSlide(slides, currrentSlide, 'portfolio-item-active');
        prevSlide(dots, currrentSlide, 'dot-active');
        if (e.target.matches('#arrow-right')) {
            currrentSlide++;
        } else if (e.target.matches('#arrow-left')) {
            currrentSlide--;
        } else if (e.target.classList.contains('dot')) {
            dots.forEach((dot, index) => {
                if (e.target === dot) {
                    currrentSlide = index;
                }
            })
        }

        if (currrentSlide >= slides.length) currrentSlide = 0;
        if (currrentSlide < 0) currrentSlide = slides.length - 1;

        nextSlide(slides, currrentSlide, 'portfolio-item-active');
        nextSlide(dots, currrentSlide, 'dot-active');
    })

    sliderBlock.addEventListener('mouseenter', (e) => {
        if (e.target.matches('.dot, .portfolio-btn')) {
            stopSlide();
        }
    }, true)

    sliderBlock.addEventListener('mouseleave', (e) => {
        if (e.target.matches('.dot, .portfolio-btn')) {
            startSlide(timeInterval);
        }
    }, true)

    addDots(slides.length)
    startSlide(timeInterval);

}

export default slider