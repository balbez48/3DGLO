/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./index.js"
/*!******************!*\
  !*** ./index.js ***!
  \******************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_timer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/timer */ \"./modules/timer.js\");\n/* harmony import */ var _modules_menu__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/menu */ \"./modules/menu.js\");\n/* harmony import */ var _modules_modal__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/modal */ \"./modules/modal.js\");\n/* harmony import */ var _modules_scroll__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/scroll */ \"./modules/scroll.js\");\n/* harmony import */ var _modules_calc__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/calc */ \"./modules/calc.js\");\n/* harmony import */ var _modules_validateForms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/validateForms */ \"./modules/validateForms.js\");\n/* harmony import */ var _modules_tabs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./modules/tabs */ \"./modules/tabs.js\");\n/* harmony import */ var _modules_slider__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./modules/slider */ \"./modules/slider.js\");\n/* harmony import */ var _modules_sendForm__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./modules/sendForm */ \"./modules/sendForm.js\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n(0,_modules_timer__WEBPACK_IMPORTED_MODULE_0__[\"default\"])('30 may 2026');\r\n(0,_modules_menu__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\r\n(0,_modules_modal__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\r\n(0,_modules_scroll__WEBPACK_IMPORTED_MODULE_3__[\"default\"])();\r\n(0,_modules_calc__WEBPACK_IMPORTED_MODULE_4__[\"default\"])();\r\n(0,_modules_validateForms__WEBPACK_IMPORTED_MODULE_5__[\"default\"])();\r\n(0,_modules_tabs__WEBPACK_IMPORTED_MODULE_6__[\"default\"])();\r\n(0,_modules_slider__WEBPACK_IMPORTED_MODULE_7__[\"default\"])();\r\n(0,_modules_sendForm__WEBPACK_IMPORTED_MODULE_8__[\"default\"])({\r\n    formId: 'form1',\r\n    someElem: [\r\n        {\r\n            type: 'block',\r\n            id: 'total'\r\n        }\r\n    ]\r\n});\r\n\r\n(0,_modules_sendForm__WEBPACK_IMPORTED_MODULE_8__[\"default\"])({\r\n    formId: 'form3',\r\n    someElem: [\r\n        {\r\n            type: 'block',\r\n            id: 'total'\r\n        }\r\n    ]\r\n});\r\n\r\n(0,_modules_sendForm__WEBPACK_IMPORTED_MODULE_8__[\"default\"])({\r\n    formId: 'form2',\r\n    someElem: [\r\n        {\r\n            type: 'block',\r\n            id: 'total'\r\n        }\r\n    ]\r\n});\n\n//# sourceURL=webpack:///./index.js?\n}");

/***/ },

/***/ "./modules/calc.js"
/*!*************************!*\
  !*** ./modules/calc.js ***!
  \*************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst calc = (price = 100) => {\r\n    const result = document.getElementById('total');\r\n    const calcBlock = document.querySelector('.calc-block');\r\n    const calcType = document.querySelector('.calc-type')\r\n    const calcSquare = document.querySelector('.calc-square')\r\n    const calcCount = document.querySelector('.calc-count')\r\n    const calcDay = document.querySelector('.calc-day')\r\n\r\n    const countCalc = () => {\r\n\r\n        const calcTypeValue = +calcType.options[calcType.selectedIndex].value;\r\n        const calcSquareValue = +calcSquare.value;\r\n\r\n        let totalValue = 0;\r\n        let calcCountValue = 1;\r\n        let calcDayValue = 1;\r\n\r\n        if (calcCount.value > 1) {\r\n            calcCountValue += +calcCount.value / 10;\r\n        }\r\n\r\n        if (calcDay.value < 5) {\r\n            calcDayValue = 2;\r\n        } else if (calcDay.value < 10) {\r\n            calcDayValue = 1.5;\r\n        }\r\n\r\n        if (calcType.value && calcSquare.value) {\r\n            result.textContent = `${price * calcTypeValue * calcSquareValue * calcCountValue * calcDayValue}`\r\n        } else {\r\n            result.textContent = \"0\"\r\n        }\r\n\r\n    }\r\n\r\n    calcBlock.addEventListener('input', (e) => {\r\n        if (e.target === calcType ||\r\n            e.target === calcSquare ||\r\n            e.target === calcCount ||\r\n            e.target === calcDay\r\n        ) {\r\n            if (/^[0-9]+$/gi.test(calcSquare.value) && /^[0-9]+$/gi.test(calcCount.value) && /^[0-9]+$/gi.test(calcDay.value))\r\n                countCalc();\r\n        }\r\n    })\r\n\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (calc);\n\n//# sourceURL=webpack:///./modules/calc.js?\n}");

/***/ },

/***/ "./modules/helpers.js"
/*!****************************!*\
  !*** ./modules/helpers.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   animate: () => (/* binding */ animate)\n/* harmony export */ });\nconst animate = ({ timing, draw, duration }) => {\r\n    let start = performance.now();\r\n\r\n    requestAnimationFrame(function animate(time) {\r\n        let timeFraction = (time - start) / duration;\r\n        if (timeFraction > 1) timeFraction = 1;\r\n\r\n        let progress = timing(timeFraction);\r\n\r\n        draw(progress);\r\n\r\n        if (timeFraction < 1) {\r\n            requestAnimationFrame(animate)\r\n        }\r\n    })\r\n}\r\n\r\n\n\n//# sourceURL=webpack:///./modules/helpers.js?\n}");

/***/ },

/***/ "./modules/menu.js"
/*!*************************!*\
  !*** ./modules/menu.js ***!
  \*************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst menu = () => {\r\n    const menuBtn = document.querySelector('.menu');\r\n    const menu = document.querySelector('menu');\r\n    const closeBtn = menu.querySelector('.close-btn');\r\n    const menuItems = menu.querySelectorAll('ul>li>a');\r\n    const body = document.querySelector('body')\r\n    const screenWidth = window.screen.width;\r\n\r\n    const handleMenu = () => {\r\n        if (screenWidth <= 768) {\r\n            if (!menu.style.transform) {\r\n                menu.style.transform = 'translateX(0)';\r\n            } else {\r\n                menu.style.transform = '';\r\n            }\r\n        } else {\r\n            menu.classList.toggle('active-menu')\r\n        }\r\n    }\r\n\r\n    menu.addEventListener('click', (e) => {\r\n        if (e.target.closest('.close-btn') || e.target.closest('a')) {\r\n            handleMenu();\r\n        }\r\n\r\n    })\r\n\r\n    menuBtn.addEventListener('click', handleMenu)\r\n\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (menu);\n\n//# sourceURL=webpack:///./modules/menu.js?\n}");

/***/ },

/***/ "./modules/modal.js"
/*!**************************!*\
  !*** ./modules/modal.js ***!
  \**************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./helpers */ \"./modules/helpers.js\");\n\r\n\r\nconst modal = () => {\r\n    const buttons = document.querySelectorAll('.popup-btn');\r\n    const modal = document.querySelector('.popup');\r\n\r\n    buttons.forEach((btn) => {\r\n        btn.addEventListener('click', () => {\r\n            modal.style.display = 'block';\r\n\r\n            (0,_helpers__WEBPACK_IMPORTED_MODULE_0__.animate)({\r\n                duration: 1000,\r\n                timing(timeFraction) {\r\n                    return timeFraction;\r\n                },\r\n                draw(progress) {\r\n                    modal.style.opacity = progress\r\n                }\r\n            })\r\n\r\n\r\n        })\r\n    })\r\n\r\n    modal.addEventListener('click', (e) => {\r\n        if (!e.target.closest('.popup-content') || e.target.classList.contains('popup-close')) {\r\n            modal.style.display = 'none';\r\n        }\r\n\r\n\r\n    })\r\n\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (modal);\n\n//# sourceURL=webpack:///./modules/modal.js?\n}");

/***/ },

/***/ "./modules/scroll.js"
/*!***************************!*\
  !*** ./modules/scroll.js ***!
  \***************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst scroll = () => {\r\n    const arrowBtn = document.querySelector('main>a');\r\n    const menuItems = document.querySelectorAll('menu>ul>li>a');\r\n    const arrayBtns = [arrowBtn, ...menuItems];\r\n\r\n    const headers = document.querySelectorAll('body>div>.container');\r\n    const arrayHeaders = [];\r\n\r\n    //избавился от лишнего контейнера\r\n    headers.forEach((elem, index) => {\r\n        if (index !== 3) {\r\n            arrayHeaders.push(elem);\r\n        }\r\n    })\r\n\r\n    // первые две кнопки переносят на первый блок\r\n    arrayBtns.forEach((btn, index) => {\r\n        btn.addEventListener('click', (event) => {\r\n            event.preventDefault();\r\n            if (index === 0 || index === 1) {\r\n                arrayHeaders[0].scrollIntoView({\r\n                    behavior: 'smooth',\r\n                    block: 'start'\r\n                })\r\n            } else {\r\n                arrayHeaders[index - 1].scrollIntoView({\r\n                    behavior: 'smooth',\r\n                    block: 'start'\r\n                })\r\n            }\r\n\r\n        })\r\n    })\r\n\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (scroll);\n\n//# sourceURL=webpack:///./modules/scroll.js?\n}");

/***/ },

/***/ "./modules/sendForm.js"
/*!*****************************!*\
  !*** ./modules/sendForm.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst sendForm = ({ formId, someElem = [] }) => {\r\n    const form = document.getElementById(formId);\r\n    const statusBlock = document.createElement('div');\r\n    const loadText = 'Загрузка...';\r\n    const errorText = 'Ошибка';\r\n    const successText = 'Наш менеджер скоро с вами свяжется!';\r\n\r\n    const validate = (list) => {\r\n        let success = true;\r\n\r\n        let check1 = false;\r\n        let check2 = false;\r\n        let check3 = false;\r\n\r\n        list.forEach((elem) => {\r\n            if (elem.getAttribute('name') === 'user_name') {\r\n                check1 = /^[а-яА-Я\\s\\-]+$/.test(elem.value);\r\n            } else if (elem.getAttribute('name') === 'user_email') {\r\n                check2 = /^[a-zA-Z0-9@\\-_.!~*']+$/.test(elem.value)\r\n            } else if (elem.getAttribute('name') === 'user_phone') {\r\n                check3 = /^[0-9()\\-+]+$/.test(elem.value)\r\n            }\r\n        })\r\n\r\n        success = check1 && check2 && check3\r\n        return success\r\n    }\r\n\r\n    const sendData = (data) => {\r\n        return fetch('https://jsonplaceholder.typicode.com/posts', {\r\n            method: 'POST',\r\n            body: JSON.stringify(data),\r\n            headers: {\r\n                \"Content-Type\": \"application/json\"\r\n            }\r\n        }).then(response => response.json())\r\n    }\r\n\r\n    const submitForm = () => {\r\n        const formElements = form.querySelectorAll('input');\r\n        const formData = new FormData(form);\r\n        const formBody = {};\r\n\r\n        statusBlock.textContent = loadText;\r\n        form.append(statusBlock)\r\n\r\n        formData.forEach((val, key) => {\r\n            formBody[key] = val\r\n        })\r\n\r\n        someElem.forEach((elem) => {\r\n            const element = document.getElementById(elem.id);\r\n            if (elem.type === 'block') {\r\n                formBody[elem.id] = element.textContent;\r\n            } else if (elem.type === 'input') {\r\n                formBody[elem.id] = element.value;\r\n            }\r\n        })\r\n\r\n        if (validate(formElements)) {\r\n            sendData(formBody).then(data => {\r\n                statusBlock.textContent = successText;\r\n                formElements.forEach(input => {\r\n                    input.value = ''\r\n                })\r\n                console.log(data);\r\n            })\r\n                .catch(error => {\r\n                    statusBlock.textContent = errorText;\r\n                })\r\n        } else {\r\n            alert('Данные не валидны')\r\n        }\r\n    }\r\n\r\n    try {\r\n        if (!form) {\r\n            throw new Error('Верни форму живо')\r\n        }\r\n\r\n        form.addEventListener('submit', (e) => {\r\n            e.preventDefault();\r\n            submitForm();\r\n        })\r\n    } catch (error) {\r\n        console.log(error.message)\r\n    }\r\n\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (sendForm);\n\n//# sourceURL=webpack:///./modules/sendForm.js?\n}");

/***/ },

/***/ "./modules/slider.js"
/*!***************************!*\
  !*** ./modules/slider.js ***!
  \***************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst slider = () => {\r\n    const sliderBlock = document.querySelector('.portfolio-content');\r\n    const slides = document.querySelectorAll('.portfolio-item');\r\n    let dots = document.querySelectorAll('.dot')\r\n    const timeInterval = 2000;\r\n    const listDots = document.querySelector('.portfolio-dots')\r\n\r\n    let currrentSlide = 0;\r\n    let interval = 0;\r\n\r\n    const addDots = (len) => {\r\n        listDots.innerHTML = '';\r\n        for (let i = 0; i < len; i++) {\r\n            const elem = document.createElement('li');\r\n            elem.className = 'dot'\r\n            if (i === 0) {\r\n                elem.classList.add('dot-active');\r\n            }\r\n            listDots.append(elem);\r\n        }\r\n        dots = listDots.querySelectorAll('.dot')\r\n    }\r\n\r\n    const prevSlide = (elems, index, strClass) => {\r\n        elems[index].classList.remove(strClass);\r\n    }\r\n\r\n    const nextSlide = (elems, index, strClass) => {\r\n        elems[index].classList.add(strClass);\r\n    }\r\n\r\n    const autoSlide = () => {\r\n        prevSlide(slides, currrentSlide, 'portfolio-item-active');\r\n        prevSlide(dots, currrentSlide, 'dot-active');\r\n        currrentSlide++;\r\n        if (currrentSlide >= slides.length) currrentSlide = 0;\r\n\r\n        nextSlide(slides, currrentSlide, 'portfolio-item-active');\r\n        nextSlide(dots, currrentSlide, 'dot-active');\r\n    }\r\n\r\n    const startSlide = (timer = 1500) => {\r\n        interval = setInterval(autoSlide, timer)\r\n    }\r\n\r\n    const stopSlide = () => {\r\n        clearInterval(interval);\r\n    }\r\n\r\n    sliderBlock.addEventListener('click', (e) => {\r\n        e.preventDefault();\r\n\r\n        if (!e.target.matches('.dot, .portfolio-btn')) return\r\n\r\n        prevSlide(slides, currrentSlide, 'portfolio-item-active');\r\n        prevSlide(dots, currrentSlide, 'dot-active');\r\n        if (e.target.matches('#arrow-right')) {\r\n            currrentSlide++;\r\n        } else if (e.target.matches('#arrow-left')) {\r\n            currrentSlide--;\r\n        } else if (e.target.classList.contains('dot')) {\r\n            dots.forEach((dot, index) => {\r\n                if (e.target === dot) {\r\n                    currrentSlide = index;\r\n                }\r\n            })\r\n        }\r\n\r\n        if (currrentSlide >= slides.length) currrentSlide = 0;\r\n        if (currrentSlide < 0) currrentSlide = slides.length - 1;\r\n\r\n        nextSlide(slides, currrentSlide, 'portfolio-item-active');\r\n        nextSlide(dots, currrentSlide, 'dot-active');\r\n    })\r\n\r\n    sliderBlock.addEventListener('mouseenter', (e) => {\r\n        if (e.target.matches('.dot, .portfolio-btn')) {\r\n            stopSlide();\r\n        }\r\n    }, true)\r\n\r\n    sliderBlock.addEventListener('mouseleave', (e) => {\r\n        if (e.target.matches('.dot, .portfolio-btn')) {\r\n            startSlide(timeInterval);\r\n        }\r\n    }, true)\r\n\r\n    addDots(slides.length)\r\n    startSlide(timeInterval);\r\n\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (slider);\n\n//# sourceURL=webpack:///./modules/slider.js?\n}");

/***/ },

/***/ "./modules/tabs.js"
/*!*************************!*\
  !*** ./modules/tabs.js ***!
  \*************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst tabs = () => {\r\n    const tabPanel = document.querySelector('.service-header');\r\n    const tabContent = document.querySelectorAll('.service-tab');\r\n    const tabs = document.querySelectorAll('.service-header-tab');\r\n\r\n    tabPanel.addEventListener('click', (e) => {\r\n        if (e.target.closest('.service-header-tab')) {\r\n            const tabBtn = e.target.closest('.service-header-tab');\r\n            tabs.forEach((tab, index) => {\r\n                if (tab === tabBtn) {\r\n                    tab.classList.add('active')\r\n                    tabContent[index].classList.remove('d-none')\r\n                } else {\r\n                    tab.classList.remove('active');\r\n                    tabContent[index].classList.add('d-none')\r\n                }\r\n            })\r\n        }\r\n\r\n    })\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (tabs);\n\n//# sourceURL=webpack:///./modules/tabs.js?\n}");

/***/ },

/***/ "./modules/timer.js"
/*!**************************!*\
  !*** ./modules/timer.js ***!
  \**************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst timer = (deadline) => {\r\n    const timerHours = document.getElementById('timer-hours');\r\n    const timerMinutes = document.getElementById('timer-minutes');\r\n    const timerSeconds = document.getElementById('timer-seconds');\r\n\r\n    const getTimeRemainig = () => {\r\n        let dateStop = new Date(deadline).getTime();\r\n        let dateNow = new Date().getTime();\r\n        let timeRemaining = (dateStop - dateNow) / 1000;\r\n        let hours = Math.floor(timeRemaining / 60 / 60);\r\n        let minutes = Math.floor((timeRemaining / 60) % 60);\r\n        let seconds = Math.floor(timeRemaining % 60);\r\n\r\n        if (timeRemaining < 0) { hours = 0; minutes = 0; seconds = 0; }\r\n\r\n        if (hours < 10) hours = '0' + hours;\r\n        if (minutes < 10) minutes = '0' + minutes;\r\n        if (seconds < 10) seconds = '0' + seconds;\r\n\r\n        return { timeRemaining, hours, minutes, seconds }\r\n    }\r\n\r\n    const updateClock = () => {\r\n        let getTime = getTimeRemainig()\r\n        timerHours.textContent = getTime.hours;\r\n        timerMinutes.textContent = getTime.minutes;\r\n        timerSeconds.textContent = getTime.seconds;\r\n    }\r\n\r\n    setInterval(() => {\r\n        updateClock();\r\n    }, 1000);\r\n\r\n\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (timer);\n\n//# sourceURL=webpack:///./modules/timer.js?\n}");

/***/ },

/***/ "./modules/validateForms.js"
/*!**********************************!*\
  !*** ./modules/validateForms.js ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst validate = () => {\r\n    const fieldNames = [...document.querySelectorAll('.form-name'), document.querySelector('.top-form')];\r\n    const fieldPhone = document.querySelectorAll('.form-phone');\r\n    const fieldEmail = document.querySelectorAll('.form-email');\r\n\r\n    fieldNames.forEach((elem, index) => {\r\n        elem.addEventListener('input', () => {\r\n            const value = elem.value;\r\n            if (/^[а-яА-Я\\s\\-]+$/.test(value)) {\r\n                console.log(`Поле с именем ${index}: `, /^[а-яА-Я\\s\\-]+$/.test(value))\r\n            } else {\r\n                console.log(`Поле с именем ${index}: `, /^[а-яА-Я\\s\\-]+$/.test(value))\r\n            }\r\n        })\r\n    })\r\n\r\n    fieldEmail.forEach((elem, index) => {\r\n        elem.addEventListener('input', () => {\r\n            const value = elem.value;\r\n            if (/^[a-zA-Z0-9@\\-_.!~*']+$/.test(value)) {\r\n                console.log(`Поле для проверки почты ${index}: `, /^[a-zA-Z0-9@\\-_.!~*']+$/.test(value))\r\n            } else {\r\n                console.log(`Поле для проверки почты ${index}: `, /^[a-zA-Z0-9@\\-_.!~*']+$/.test(value))\r\n            }\r\n        })\r\n    })\r\n\r\n    fieldPhone.forEach((elem, index) => {\r\n        elem.addEventListener('input', () => {\r\n            const value = elem.value;\r\n            if (/^[0-9()\\-+]+$/.test(value)) {\r\n                console.log(`Поле для проверки номера ${index}: `, /^[0-9()\\-+]+$/.test(value))\r\n            } else {\r\n                console.log(`Поле для проверки номера ${index}: `, /^[0-9()\\-+]+$/.test(value))\r\n            }\r\n        })\r\n    })\r\n\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (validate);\n\n//# sourceURL=webpack:///./modules/validateForms.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./index.js");
/******/ 	
/******/ })()
;