const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');

burger.addEventListener('click', function () {
    menu.classList.toggle('open');
});

const films = [
    { id: 'dune', title: 'Дюна: Часть вторая', meta: 'Фантастика • 2 ч 46 мин', moods: ['adventure', 'space', 'group'] },
    { id: 'creator', title: 'Создатель', meta: 'Фантастика • 2 ч 13 мин', moods: ['adventure', 'group'] },
    { id: 'flower-moon', title: 'Убийцы цветочной луны', meta: 'Триллер • 1 ч 58 мин', moods: ['thriller'] },
    { id: 'napoleon', title: 'Наполеон: Режиссерская версия', meta: 'Биография • 2 ч 38 мин', moods: ['adventure'] },
    { id: 'interstellar', title: 'Интерстеллар', meta: 'Фантастика • 2 ч 49 мин', moods: ['space', 'group'] },
    { id: 'bladerunner', title: 'Бегущий по лезвию 2049', meta: 'Фантастика • 2 ч 44 мин', moods: ['thriller', 'space'] }
];

function findFilm(id) {
    let found = null;
    films.forEach(function (film) {
        if (film.id === id) {
            found = film;
        }
    });
    return found;
}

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

document.querySelectorAll('.close-modal').forEach(function (button) {
    button.addEventListener('click', function () {
        button.closest('dialog').close();
    });
});

const data = loadData();
const profileName = document.querySelector('.profile-name');
const nameForm = document.querySelector('.name-form');
const nameError = document.querySelector('.name-error');

function showName() {
    if (data.profile) {
        profileName.textContent = data.profile;
    } else {
        profileName.textContent = 'Зритель';
    }
    nameForm.elements.name.value = data.profile;
}

showName();

nameForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = nameForm.elements.name.value.trim();
    if (name === '') {
        nameError.classList.remove('hide');
        return;
    }
    nameError.classList.add('hide');
    data.profile = name;
    saveData(data);
    showName();
});

const savedList = document.querySelector('.saved-list');
const savedEmpty = document.querySelector('.saved-empty');

function showSaved() {
    savedList.textContent = '';
    data.saved.forEach(function (id) {
        const film = findFilm(id);
        const item = document.createElement('li');
        item.classList.add('saved-item');
        const text = document.createElement('div');
        const title = document.createElement('b');
        title.textContent = film.title;
        const meta = document.createElement('small');
        meta.textContent = film.meta;
        text.append(title, meta);
        const remove = document.createElement('button');
        remove.classList.add('link');
        remove.type = 'button';
        remove.textContent = 'Убрать';
        remove.addEventListener('click', function () {
            data.saved = data.saved.filter(function (item) {
                return item !== id;
            });
            saveData(data);
            showSaved();
        });
        item.append(text, remove);
        savedList.append(item);
    });
    if (data.saved.length === 0) {
        savedEmpty.classList.remove('hide');
    } else {
        savedEmpty.classList.add('hide');
    }
}

showSaved();

const reviewsGrid = document.querySelector('.reviews-grid');
const reviewsEmpty = document.querySelector('.reviews-empty');
const reviewModal = document.querySelector('.review-modal');
const reviewForm = document.querySelector('.review-form');

function showReviews() {
    reviewsGrid.textContent = '';
    data.reviews.forEach(function (review) {
        const card = document.createElement('article');
        card.classList.add('review');
        const film = document.createElement('div');
        film.classList.add('chip', 'chip-small');
        film.textContent = review.film;
        const text = document.createElement('p');
        text.classList.add('review-text');
        text.textContent = review.text;
        const author = document.createElement('p');
        author.classList.add('review-author');
        author.textContent = review.author;
        card.append(film, text, author);
        reviewsGrid.append(card);
    });
    if (data.reviews.length === 0) {
        reviewsEmpty.classList.remove('hide');
    } else {
        reviewsEmpty.classList.add('hide');
    }
}

showReviews();

document.querySelector('.open-review-form').addEventListener('click', function () {
    reviewForm.reset();
    reviewForm.querySelector('.error').classList.add('hide');
    reviewModal.showModal();
});

reviewForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const film = reviewForm.elements.film.value.trim();
    const text = reviewForm.elements.text.value.trim();

    if (film === '' || text === '') {
        reviewForm.querySelector('.error').classList.remove('hide');
        return;
    }

    let author = 'Ты';
    if (data.profile) {
        author = data.profile;
    }
    data.reviews.push({ film: film, text: text, author: author });
    saveData(data);
    showReviews();
    reviewModal.close();
});
