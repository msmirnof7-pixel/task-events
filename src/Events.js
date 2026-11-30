// 1. Создание кнопки «Удали меня» с удалением при клике
export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';
    button.addEventListener('click', () => button.remove());
    document.body.appendChild(button);
}

// 2. Создание маркированного списка из массива строк с атрибутом title при наведении
export function createArrList(arr) {
    const ul = document.createElement('ul');
    arr.forEach((itemText) => {
        const li = document.createElement('li');
        li.textContent = itemText;
        li.addEventListener('mouseover', () => li.setAttribute('title', li.textContent));
        ul.appendChild(li);
    });
    document.body.appendChild(ul);
}

// 3. Создание ссылки с добавлением href к тексту при первом клике
export function createLink() {
    const link = document.createElement('a');
    link.href = 'https://tensor.ru';
    link.textContent = 'tensor';
    let isClickedOnce = false;

    link.addEventListener('click', (event) => {
        if (!isClickedOnce) {
            event.preventDefault();
            link.textContent += ` ${link.getAttribute('href')}`;
            isClickedOnce = true;
        }
    });
    document.body.appendChild(link);
}

// 4. Создание списка с кнопкой добавления пунктов и динамическим изменением текста
export function createList() {
    const ul = document.createElement('ul');
    const initialLi = document.createElement('li');
    initialLi.textContent = 'Пункт';
    ul.appendChild(initialLi);

    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    ul.addEventListener('click', (event) => {
        if (event.target.tagName === 'LI') {
            event.target.textContent += '!';
        }
    });

    button.addEventListener('click', () => {
        const newLi = document.createElement('li');
        newLi.textContent = 'Пункт';
        ul.appendChild(newLi);
    });

    document.body.appendChild(ul);
    document.body.appendChild(button);
}
