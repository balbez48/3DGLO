const calc = (price = 100) => {
    const result = document.getElementById('total');
    const calcBlock = document.querySelector('.calc-block');
    const calcType = document.querySelector('.calc-type')
    const calcSquare = document.querySelector('.calc-square')
    const calcCount = document.querySelector('.calc-count')
    const calcDay = document.querySelector('.calc-day')

    const countCalc = () => {

        const calcTypeValue = +calcType.options[calcType.selectedIndex].value;
        const calcSquareValue = +calcSquare.value;

        let totalValue = 0;
        let calcCountValue = 1;
        let calcDayValue = 1;

        if (calcCount.value > 1) {
            calcCountValue += +calcCount.value / 10;
        }

        if (calcDay.value < 5) {
            calcDayValue = 2;
        } else if (calcDay.value < 10) {
            calcDayValue = 1.5;
        }

        if (calcType.value && calcSquare.value) {
            result.textContent = `${price * calcTypeValue * calcSquareValue * calcCountValue * calcDayValue}`
        } else {
            result.textContent = "0"
        }

    }

    calcBlock.addEventListener('input', (e) => {
        if (e.target === calcType ||
            e.target === calcSquare ||
            e.target === calcCount ||
            e.target === calcDay
        ) {
            if (/^[0-9]+$/gi.test(calcSquare.value) && /^[0-9]+$/gi.test(calcCount.value) && /^[0-9]+$/gi.test(calcDay.value))
                countCalc();
        }
    })

}

export default calc