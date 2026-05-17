const validate = () => {
    const fieldNames = [...document.querySelectorAll('.form-name'), document.querySelector('.top-form')];
    const fieldPhone = document.querySelectorAll('.form-phone');
    const fieldEmail = document.querySelectorAll('.form-email');

    fieldNames.forEach((elem, index) => {
        elem.addEventListener('input', () => {
            const value = elem.value;
            if (/^[а-яА-Я\s\-]+$/.test(value)) {
                console.log(`Поле с именем ${index}: `, /^[а-яА-Я\s\-]+$/.test(value))
            } else {
                console.log(`Поле с именем ${index}: `, /^[а-яА-Я\s\-]+$/.test(value))
            }
        })
    })

    fieldEmail.forEach((elem, index) => {
        elem.addEventListener('input', () => {
            const value = elem.value;
            if (/^[a-zA-Z0-9@\-_.!~*']+$/.test(value)) {
                console.log(`Поле для проверки почты ${index}: `, /^[a-zA-Z0-9@\-_.!~*']+$/.test(value))
            } else {
                console.log(`Поле для проверки почты ${index}: `, /^[a-zA-Z0-9@\-_.!~*']+$/.test(value))
            }
        })
    })

    fieldPhone.forEach((elem, index) => {
        elem.addEventListener('input', () => {
            const value = elem.value;
            if (/^[0-9()\-+]+$/.test(value)) {
                console.log(`Поле для проверки номера ${index}: `, /^[0-9()\-+]+$/.test(value))
            } else {
                console.log(`Поле для проверки номера ${index}: `, /^[0-9()\-+]+$/.test(value))
            }
        })
    })

}

export default validate