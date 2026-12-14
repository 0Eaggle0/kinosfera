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

document.querySelectorAll('.close-modal').forEach(function (button) {
    button.addEventListener('click', function () {
        button.closest('dialog').close();
    });
});

const data = loadData();
const roomList = document.querySelector('.room-list');
const memberList = document.querySelector('.member-list');
const roomModal = document.querySelector('.room-modal');
const roomForm = document.querySelector('.room-form');

document.querySelectorAll('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
        document.querySelectorAll('.tab').forEach(function (other) {
            other.classList.remove('active');
        });
        tab.classList.add('active');
        if (tab.dataset.tab === 'room-list') {
            roomList.classList.remove('hide');
            memberList.classList.add('hide');
        } else {
            roomList.classList.add('hide');
            memberList.classList.remove('hide');
        }
    });
});

function findRoom(id) {
    let found = null;
    data.rooms.forEach(function (room) {
        if (room.id === id) {
            found = room;
        }
    });
    return found;
}

function myName() {
    if (data.profile) {
        return data.profile;
    }
    return 'Гость';
}

function createRoomCard(room) {
    const card = document.createElement('article');
    card.classList.add('room');
    card.dataset.id = room.id;

    const icon = document.createElement('img');
    icon.classList.add('room-avatar', 'room-icon');
    icon.src = '../img/room.svg';
    icon.alt = '';

    const info = document.createElement('div');
    info.classList.add('room-info');
    const title = document.createElement('h3');
    title.textContent = room.title;
    const note = document.createElement('p');
    note.textContent = 'Фильм: ' + room.film + ' · Ведущий: ' + room.members[0];
    info.append(title, note);

    const button = document.createElement('button');
    button.classList.add('button', 'button-teal', 'button-small', 'join-button');
    button.type = 'button';
    button.textContent = 'Войти';

    card.append(icon, info, button);
    roomList.append(card);
}

function showRooms() {
    data.rooms.forEach(function (room) {
        let card = roomList.querySelector('[data-id="' + room.id + '"]');
        if (!card) {
            createRoomCard(room);
            card = roomList.querySelector('[data-id="' + room.id + '"]');
        }
        if (room.members.includes(myName())) {
            card.querySelector('.join-button').textContent = 'Вы в комнате';
        }
    });

    memberList.textContent = '';
    data.rooms.forEach(function (room) {
        const item = document.createElement('li');
        const title = document.createElement('b');
        title.textContent = room.title;
        item.append(title, room.members.join(', '));
        memberList.append(item);
    });
}

showRooms();

roomList.addEventListener('click', function (event) {
    const button = event.target.closest('.join-button');
    if (!button) {
        return;
    }
    const room = findRoom(button.closest('.room').dataset.id);
    if (!room.members.includes(myName())) {
        room.members.push(myName());
        saveData(data);
    }
    showRooms();
});

document.querySelector('.open-room-form').addEventListener('click', function () {
    roomForm.reset();
    roomForm.querySelector('.error').classList.add('hide');
    if (data.profile) {
        roomForm.elements.name.value = data.profile;
    }
    roomModal.showModal();
});

roomForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const title = roomForm.elements.title.value.trim();
    const name = roomForm.elements.name.value.trim();
    const film = roomForm.elements.film.value.trim();

    if (title === '' || name === '' || film === '') {
        roomForm.querySelector('.error').classList.remove('hide');
        return;
    }

    data.profile = name;
    data.rooms.push({ id: 'room-' + Date.now(), title: title, film: film, members: [name] });
    saveData(data);
    showRooms();
    roomModal.close();
});
