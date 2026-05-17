const sendForm = ({ formId, someElem = [] }) => {
    const form = document.getElementById(formId);
    const statusBlock = document.createElement('div');
    const loadText = 'Загрузка...';
    const errorText = 'Ошибка';
    const successText = 'Наш менеджер скоро с вами свяжется!';

    const validate = (list) => {
        let success = true;

        let check1 = false;
        let check2 = false;
        let check3 = false;

        list.forEach((elem) => {
            if (elem.getAttribute('name') === 'user_name') {
                check1 = /^[а-яА-Я\s\-]+$/.test(elem.value);
            } else if (elem.getAttribute('name') === 'user_email') {
                check2 = /^[a-zA-Z0-9@\-_.!~*']+$/.test(elem.value)
            } else if (elem.getAttribute('name') === 'user_phone') {
                check3 = /^[0-9()\-+]+$/.test(elem.value)
            }
        })

        success = check1 && check2 && check3
        return success
    }

    const sendData = (data) => {
        return fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                "Content-Type": "application/json"
            }
        }).then(response => response.json())
    }

    const submitForm = () => {
        const formElements = form.querySelectorAll('input');
        const formData = new FormData(form);
        const formBody = {};

        statusBlock.textContent = loadText;
        form.append(statusBlock)

        formData.forEach((val, key) => {
            formBody[key] = val
        })

        someElem.forEach((elem) => {
            const element = document.getElementById(elem.id);
            if (elem.type === 'block') {
                formBody[elem.id] = element.textContent;
            } else if (elem.type === 'input') {
                formBody[elem.id] = element.value;
            }
        })

        if (validate(formElements)) {
            sendData(formBody).then(data => {
                statusBlock.textContent = successText;
                formElements.forEach(input => {
                    input.value = ''
                })
                console.log(data);
            })
                .catch(error => {
                    statusBlock.textContent = errorText;
                })
        } else {
            alert('Данные не валидны')
        }
    }

    try {
        if (!form) {
            throw new Error('Верни форму живо')
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            submitForm();
        })
    } catch (error) {
        console.log(error.message)
    }

}

export default sendForm