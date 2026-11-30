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

const data = loadData();
const bookmark = document.querySelector('.bookmark');

function showBookmark() {
    if (data.saved.includes('dune')) {
        bookmark.classList.add('saved');
    } else {
        bookmark.classList.remove('saved');
    }
}

showBookmark();

bookmark.addEventListener('click', function () {
    if (data.saved.includes('dune')) {
        data.saved = data.saved.filter(function (id) {
            return id !== 'dune';
        });
    } else {
        data.saved.push('dune');
    }
    saveData(data);
    showBookmark();
});

const moods = document.querySelectorAll('.mood');
const moodHint = document.querySelector('.mood-hint');
const recommendList = document.querySelector('.recommend-list');

moods.forEach(function (mood) {
    mood.addEventListener('click', function () {
        mood.classList.toggle('active');
        moodHint.textContent = '';
    });
});

document.querySelector('.recommend-button').addEventListener('click', function () {
    const selected = [];
    moods.forEach(function (mood) {
        if (mood.classList.contains('active')) {
            selected.push(mood.dataset.mood);
        }
    });

    recommendList.textContent = '';
    if (selected.length === 0) {
        moodHint.textContent = 'Сначала выбери настроение.';
        return;
    }

    films.forEach(function (film) {
        let fits = false;
        film.moods.forEach(function (mood) {
            if (selected.includes(mood)) {
                fits = true;
            }
        });
        if (fits) {
            const item = document.createElement('li');
            item.classList.add('chip', 'chip-teal');
            item.textContent = film.title;
            recommendList.append(item);
        }
    });
    moodHint.textContent = 'Бэтти советует: ' + recommendList.children.length + ' фильм(а)';
});
