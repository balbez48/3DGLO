import timer from './modules/timer';
import menu from './modules/menu';
import modal from './modules/modal';
import scroll from './modules/scroll';
import calc from './modules/calc';
import validate from './modules/validateForms';
import tabs from './modules/tabs';
import slider from './modules/slider';
import sendForm from './modules/sendForm';


timer('30 may 2026');
menu();
modal();
scroll();
calc();
validate();
tabs();
slider();
sendForm({
    formId: 'form1',
    someElem: [
        {
            type: 'block',
            id: 'total'
        }
    ]
});

sendForm({
    formId: 'form3',
    someElem: [
        {
            type: 'block',
            id: 'total'
        }
    ]
});

sendForm({
    formId: 'form2',
    someElem: [
        {
            type: 'block',
            id: 'total'
        }
    ]
});