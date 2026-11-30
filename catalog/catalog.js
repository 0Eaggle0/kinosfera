const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');

burger.addEventListener('click', function () {
    menu.classList.toggle('open');
});

const demoData = {
    profile: '',
    saved: [],
    rooms: [
        { id: 'interstellar', title: 'Интерстеллар', film: 'Интерстеллар', members: ['Артём'] },
        { id: 'bladerunner', title: 'Бегущий по лезвию 2049', film: 'Бегущий по лезвию 2049', members: ['София'] }
    ],
    reviews: []
};

function loadData() {
    const saved = localStorage.getItem('kinosphere');
    if (saved === null) {
        return JSON.parse(JSON.stringify(demoData));
    }
    try {
        return JSON.parse(saved);
    } catch {
        return JSON.parse(JSON.stringify(demoData));
    }
}

function saveData(data) {
    localStorage.setItem('kinosphere', JSON.stringify(data));
}

const data = loadData();
const cards = document.querySelectorAll('.card');

function showSaveButton(button, id) {
    if (data.saved.includes(id)) {
        button.classList.add('saved');
        button.textContent = 'В списке ✓';
    } else {
        button.classList.remove('saved');
        button.textContent = 'В мой список';
    }
}

cards.forEach(function (card) {
    const button = card.querySelector('.save-button');
    const id = card.dataset.film;
    showSaveButton(button, id);

    button.addEventListener('click', function () {
        if (data.saved.includes(id)) {
            data.saved = data.saved.filter(function (item) {
                return item !== id;
            });
        } else {
            data.saved.push(id);
        }
        saveData(data);
        showSaveButton(button, id);
    });
});

const searchForm = document.querySelector('.search');
const searchEmpty = document.querySelector('.search-empty');

function search() {
    const query = searchForm.elements.query.value.trim().toLowerCase();
    let count = 0;
    cards.forEach(function (card) {
        if (card.textContent.toLowerCase().includes(query)) {
            card.classList.remove('hide');
            count = count + 1;
        } else {
            card.classList.add('hide');
        }
    });
    if (count === 0) {
        searchEmpty.classList.remove('hide');
    } else {
        searchEmpty.classList.add('hide');
    }
}

searchForm.elements.query.addEventListener('input', search);
searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    search();
});

const collections = {
    potter: ['Философский камень', 'Тайная комната', 'Узник Азкабана', 'Кубок огня', 'Орден Феникса', 'Принц-полукровка', 'Дары Смерти: Часть I', 'Дары Смерти: Часть II'],
    lotr: ['Братство Кольца', 'Две крепости', 'Возвращение короля'],
    marvel: ['Мстители', 'Мстители: Эра Альтрона', 'Мстители: Война бесконечности', 'Мстители: Финал'],
    wick: ['Джон Уик', 'Джон Уик 2', 'Джон Уик 3', 'Джон Уик 4']
};

document.querySelectorAll('.franchise').forEach(function (franchise) {
    const button = franchise.querySelector('.franchise-button');
    const list = franchise.querySelector('.franchise-list');

    button.addEventListener('click', function () {
        if (list.children.length === 0) {
            collections[franchise.dataset.collection].forEach(function (name) {
                const item = document.createElement('li');
                item.textContent = name;
                list.append(item);
            });
        }
        list.classList.toggle('hide');
        if (list.classList.contains('hide')) {
            button.textContent = 'Список фильмов';
        } else {
            button.textContent = 'Скрыть список';
        }
    });
});
