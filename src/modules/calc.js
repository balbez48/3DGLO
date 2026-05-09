const calc = () => {
    const inputs = document.querySelectorAll('.calc-item')
    const result = document.getElementById('total');

    let checkInput1 = false;
    let checkInput2 = false;
    let checkInput3 = false;

    const checkInputs = () => {
        if (checkInput1 && checkInput2 && checkInput3) {
            result.textContent = `${inputs[1].value * 1000 + inputs[2].value * 5000 + inputs[3].value * 7500}`
        }
    }

    inputs[1].addEventListener('input', () => {
        checkInput1 = /^[0-9]+$/gi.test(inputs[1].value);
        checkInputs();
    })

    inputs[2].addEventListener('input', () => {
        checkInput2 = /^[0-9]+$/gi.test(inputs[2].value);
        checkInputs();
    })

    inputs[3].addEventListener('input', () => {
        checkInput3 = /^[0-9]+$/gi.test(inputs[3].value);
        checkInputs();
    })

}

export default calc