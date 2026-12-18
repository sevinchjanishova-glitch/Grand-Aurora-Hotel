/* ============================================
   GRAND AURORA HOTEL - Booking System JS
   Demo data + localStorage for bookings
   Architecture ready for backend integration
   ============================================ */

// ========== ROOM DATA (Demo) ==========
const roomsData = [
    {
        id: 'standard',
        name: 'Standard Room',
        type: 'standard',
        price: 8500,
        capacity: 2,
        size: '28 м²',
        image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
        amenities: ['Wi-Fi', 'Кондиционер', 'Телевизор', 'Минибар'],
        description: 'Ыңгайлуу жана заманбап стандарт бөлмө',
        available: 12
    },
    {
        id: 'deluxe',
        name: 'Deluxe Room',
        type: 'deluxe',
        price: 12500,
        capacity: 2,
        size: '38 м²',
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
        amenities: ['Wi-Fi', 'Кондиционер', 'Минибар', 'Жакузи', 'Балкон'],
        description: 'Кеңейтилген люкс бөлмө кошумча ыңгайлуулуктар менен',
        available: 8
    },
    {
        id: 'luxury',
        name: 'Luxury Room',
        type: 'luxury',
        price: 18000,
        capacity: 3,
        size: '48 м²',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
        amenities: ['Wi-Fi', 'Смарт ТВ', 'Минибар', 'Жакузи', 'Балкон', 'Кофе машина'],
        description: 'Премиум деңгээлдеги люкс бөлмө',
        available: 5
    },
    {
        id: 'family',
        name: 'Family Room',
        type: 'family',
        price: 15000,
        capacity: 4,
        size: '55 м²',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
        amenities: ['Wi-Fi', '2 уктоочу бөлмө', 'Кондиционер', 'Минибар', 'Балдар зонасы'],
        description: 'Үй-бүлө үчүн идеалдуу кенен бөлмө',
        available: 6
    },
    {
        id: 'presidential',
        name: 'Presidential Suite',
        type: 'presidential',
        price: 35000,
        capacity: 4,
        size: '120 м²',
        image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
        amenities: ['Wi-Fi', 'Гостиная', 'Жакузи', 'Терраса', 'Баттлер', 'Премиум минибар'],
        description: 'Эң жогорку деңгээлдеги президенттик люкс',
        available: 2
    }
];

// Current filtered rooms
let currentRooms = [...roomsData];

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    renderRooms(currentRooms);
    setupNavigation();
    setupDates();
    setupBookingForm();
    setupContactForm();
    setupScrollEffects();
    initBookingsStorage();
});

// ========== RENDER ROOMS ==========
function renderRooms(rooms) {
    const grid = document.getElementById('rooms-grid');
    if (!grid) return;

    if (rooms.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <i class="fas fa-bed" style="font-size: 48px; color: #c9a227; margin-bottom: 16px;"></i>
                <h3>Бөлмө табылган жок</h3>
                <p style="color: #6b7280;">Башка критерийлер менен издеп көрүңүз</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = rooms.map(room => `
        <div class="room-card" data-type="${room.type}" data-price="${room.price}">
            <div class="room-image">
                <img src="${room.image}" alt="${room.name}" loading="lazy">
                <span class="room-badge">${room.available} бош</span>
                <div class="room-price-tag">
                    <div class="price">${room.price.toLocaleString()} сом</div>
                    <div class="per">/ түн</div>
                </div>
            </div>
            <div class="room-content">
                <h3>${room.name}</h3>
                <div class="room-meta">
                    <span><i class="fas fa-user"></i> ${room.capacity} конок</span>
                    <span><i class="fas fa-expand"></i> ${room.size}</span>
                </div>
                <div class="room-amenities">
                    ${room.amenities.map(a => `<span class="amenity">${a}</span>`).join('')}
                </div>
                <button class="btn btn-primary" onclick="selectRoom('${room.id}')">
                    <i class="fas fa-calendar-check"></i> Брондоо
                </button>
            </div>
        </div>
    `).join('');
}

// ========== FILTER ROOMS ==========
function filterRooms() {
    const roomType = document.getElementById('search-room-type')?.value || 'all';
    const guests = parseInt(document.getElementById('search-guests')?.value || 2);
    const checkin = document.getElementById('search-checkin')?.value;
    const checkout = document.getElementById('search-checkout')?.value;

    let filtered = roomsData.filter(room => {
        if (roomType !== 'all' && room.type !== roomType) return false;
        if (room.capacity < guests) return false;
        return true;
    });

    if (checkin && checkout) {
        filtered = filtered.filter(room => room.available > 0);
    }

    currentRooms = filtered;
    renderRooms(currentRooms);
    document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        
        if (filter === 'all') {
            currentRooms = [...roomsData];
        } else {
            currentRooms = roomsData.filter(r => r.type === filter);
        }
        renderRooms(currentRooms);
    });
});

// ========== SORT ROOMS ==========
function sortRooms() {
    const sortValue = document.getElementById('sort-rooms')?.value || 'default';
    let sorted = [...currentRooms];

    switch (sortValue) {
        case 'price-asc':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            sorted = [...currentRooms];
    }

    renderRooms(sorted);
}

// ========== SELECT ROOM ==========
function selectRoom(roomId) {
    const roomSelect = document.getElementById('room-type');
    if (roomSelect) {
        roomSelect.value = roomId;
    }
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
}

// ========== NAVIGATION ==========
function setupNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    });

    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu?.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// ========== DATES ==========
function setupDates() {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

    const checkinInputs = ['checkin', 'search-checkin'];
    const checkoutInputs = ['checkout', 'search-checkout'];

    checkinInputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.min = today;
            el.value = today;
        }
    });

    checkoutInputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.min = tomorrow;
            el.value = tomorrow;
        }
    });

    document.getElementById('checkin')?.addEventListener('change', function() {
        const checkout = document.getElementById('checkout');
        if (checkout) {
            const nextDay = new Date(this.value);
            nextDay.setDate(nextDay.getDate() + 1);
            checkout.min = nextDay.toISOString().split('T')[0];
            if (checkout.value <= this.value) {
                checkout.value = nextDay.toISOString().split('T')[0];
            }
        }
    });
}

// ========== AVAILABILITY CHECK ==========
function checkAvailability() {
    const roomType = document.getElementById('room-type')?.value;
    const checkin = document.getElementById('checkin')?.value;
    const checkout = document.getElementById('checkout')?.value;
    const guests = parseInt(document.getElementById('guests')?.value || 1);
    const statusEl = document.getElementById('availability-status');

    if (!roomType || !checkin || !checkout) {
        statusEl.className = 'form-availability unavailable';
        statusEl.textContent = 'Сураныч, бардык талааларды толтуруңуз.';
        return;
    }

    if (new Date(checkout) <= new Date(checkin)) {
        statusEl.className = 'form-availability unavailable';
        statusEl.textContent = 'Кетүү күнү келүү күнүнөн кийин болушу керек.';
        return;
    }

    const room = roomsData.find(r => r.id === roomType);
    if (!room) {
        statusEl.className = 'form-availability unavailable';
        statusEl.textContent = 'Бөлмө табылган жок.';
        return;
    }

    if (guests > room.capacity) {
        statusEl.className = 'form-availability unavailable';
        statusEl.textContent = `Бул бөлмө максимум ${room.capacity} конокко ылайыктуу.`;
        return;
    }

    const bookings = getBookings();
    const conflicting = bookings.filter(b => 
        b.roomType === roomType &&
        b.status !== 'cancelled' &&
        !(new Date(b.checkout) <= new Date(checkin) || new Date(b.checkin) >= new Date(checkout))
    );

    const availableCount = room.available - conflicting.length;

    if (availableCount > 0) {
        const nights = Math.ceil((new Date(checkout) - new Date(checkin)) / 86400000);
        let total = room.price * nights;
        let discount = 0;
        if (nights >= 3) {
            discount = Math.round(total * 0.15);
            total -= discount;
        }

        statusEl.className = 'form-availability available';
        statusEl.innerHTML = `
            <i class="fas fa-check-circle"></i> 
            <strong>${room.name}</strong> бош! 
            ${nights} түн × ${room.price.toLocaleString()} сом
            ${discount > 0 ? ` (−${discount.toLocaleString()} сом арзандатуу)` : ''}
            = <strong>${total.toLocaleString()} сом</strong>
        `;
    } else {
        statusEl.className = 'form-availability unavailable';
        statusEl.innerHTML = `<i class="fas fa-times-circle"></i> Тилекке каршы, бул күндөргө ${room.name} бош эмес.`;
    }
}

// ========== BOOKING FORM ==========
function setupBookingForm() {
    const form = document.getElementById('booking-form');
    form?.addEventListener('submit', function(e) {
        e.preventDefault();
        processBooking();
    });
}

function processBooking() {
    const fullName = document.getElementById('full-name')?.value.trim();
    const phone = document.getElementById('phone')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const guests = document.getElementById('guests')?.value;
    const checkin = document.getElementById('checkin')?.value;
    const checkout = document.getElementById('checkout')?.value;
    const roomType = document.getElementById('room-type')?.value;
    const specialRequests = document.getElementById('special-requests')?.value.trim();

    if (!fullName || !phone || !checkin || !checkout || !roomType) {
        alert('Сураныч, бардык милдеттүү талааларды толтуруңуз.');
        return;
    }

    if (new Date(checkout) <= new Date(checkin)) {
        alert('Кетүү күнү келүү күнүнөн кийин болушу керек.');
        return;
    }

    const room = roomsData.find(r => r.id === roomType);
    if (!room) {
        alert('Бөлмө табылган жок.');
        return;
    }

    const bookings = getBookings();
    const conflicting = bookings.filter(b => 
        b.roomType === roomType &&
        b.status !== 'cancelled' &&
        !(new Date(b.checkout) <= new Date(checkin) || new Date(b.checkin) >= new Date(checkout))
    );

    if (conflicting.length >= room.available) {
        alert('Тилекке каршы, бул күндөргө бөлмө бош эмес.');
        return;
    }

    const nights = Math.ceil((new Date(checkout) - new Date(checkin)) / 86400000);
    let total = room.price * nights;
    let discount = 0;
    if (nights >= 3) {
        discount = Math.round(total * 0.15);
        total -= discount;
    }

    const booking = {
        id: 'BK' + Date.now().toString(36).toUpperCase(),
        fullName,
        phone,
        email: email || '',
        guests: parseInt(guests),
        checkin,
        checkout,
        roomType,
        roomName: room.name,
        pricePerNight: room.price,
        nights,
        discount,
        total,
        specialRequests: specialRequests || '',
        status: 'confirmed',
        createdAt: new Date().toISOString()
    };

    saveBooking(booking);
    showConfirmation(booking);

    document.getElementById('booking-form')?.reset();
    setupDates();
    document.getElementById('availability-status').className = 'form-availability';
    document.getElementById('availability-status').textContent = '';
}

// ========== STORAGE ==========
function initBookingsStorage() {
    if (!localStorage.getItem('hotel_bookings')) {
        localStorage.setItem('hotel_bookings', JSON.stringify([]));
    }
}

function getBookings() {
    try {
        return JSON.parse(localStorage.getItem('hotel_bookings') || '[]');
    } catch {
        return [];
    }
}

function saveBooking(booking) {
    const bookings = getBookings();
    bookings.push(booking);
    localStorage.setItem('hotel_bookings', JSON.stringify(bookings));
}

function deleteBooking(id) {
    let bookings = getBookings();
    bookings = bookings.filter(b => b.id !== id);
    localStorage.setItem('hotel_bookings', JSON.stringify(bookings));
    renderAdminBookings();
}

// ========== CONFIRMATION MODAL ==========
function showConfirmation(booking) {
    const modal = document.getElementById('confirm-modal');
    const message = document.getElementById('confirm-message');
    const details = document.getElementById('confirm-details');

    message.textContent = `Урматтуу ${booking.fullName}, сиздин брондооңуз ийгиликтүү кабыл алынды!`;

    details.innerHTML = `
        <p><strong>Брондоо ID:</strong> ${booking.id}</p>
        <p><strong>Бөлмө:</strong> ${booking.roomName}</p>
        <p><strong>Келүү:</strong> ${formatDate(booking.checkin)}</p>
        <p><strong>Кетүү:</strong> ${formatDate(booking.checkout)}</p>
        <p><strong>Коноктор:</strong> ${booking.guests}</p>
        <p><strong>Түн саны:</strong> ${booking.nights}</p>
        ${booking.discount > 0 ? `<p><strong>Арзандатуу:</strong> −${booking.discount.toLocaleString()} сом</p>` : ''}
        <p><strong>Жалпы сумма:</strong> ${booking.total.toLocaleString()} сом</p>
        <p style="margin-top:12px; color:#6b7280; font-size:13px;">Ырастоо билдирүүсү телефонуңузга жөнөтүлдү. Суроолоруңуз болсо +996 312 123 456 номерине чалыңыз.</p>
    `;

    modal?.classList.add('active');
}

function closeConfirm() {
    document.getElementById('confirm-modal')?.classList.remove('active');
}

function formatDate(dateStr) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('ky-KG', options);
}

// ========== CONTACT FORM ==========
function setupContactForm() {
    const form = document.getElementById('contact-form');
    form?.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('contact-name')?.value;
        alert(`Рахмат, ${name}! Сиздин билдирүүңүз кабыл алынды. Биз жакында жооп беребиз.`);
        form.reset();
    });
}

// ========== ADMIN PANEL ==========
function openAdmin() {
    document.getElementById('admin-modal')?.classList.add('active');
    document.getElementById('admin-login').style.display = 'block';
    document.getElementById('admin-dashboard').style.display = 'none';
    document.getElementById('admin-password').value = '';
}

function closeAdmin() {
    document.getElementById('admin-modal')?.classList.remove('active');
}

function adminLogin() {
    const password = document.getElementById('admin-password')?.value;
    if (password === 'admin123') {
        document.getElementById('admin-login').style.display = 'none';
        document.getElementById('admin-dashboard').style.display = 'block';
        renderAdminBookings();
    } else {
        alert('Туура эмес сырсөз!');
    }
}

function adminLogout() {
    document.getElementById('admin-login').style.display = 'block';
    document.getElementById('admin-dashboard').style.display = 'none';
}

function renderAdminBookings() {
    const tbody = document.getElementById('bookings-body');
    const bookings = getBookings().reverse();

    if (bookings.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" style="text-align:center; padding:40px; color:#6b7280;">
                    Азырынча брондоолор жок
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = bookings.map(b => `
        <tr>
            <td><strong>${b.id}</strong></td>
            <td>${b.fullName}</td>
            <td>${b.phone}</td>
            <td>${b.roomName}</td>
            <td>${b.checkin}</td>
            <td>${b.checkout}</td>
            <td>${b.guests}</td>
            <td>
                <span class="status-badge status-${b.status}">
                    ${b.status === 'confirmed' ? 'Ырасталган' : b.status === 'cancelled' ? 'Жокко чыгарылган' : 'Күтүүдө'}
                </span>
            </td>
            <td>
                <button class="btn-danger" onclick="deleteBooking('${b.id}')" title="Жок кылуу">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function exportBookings() {
    const bookings = getBookings();
    if (bookings.length === 0) {
        alert('Экспорттоо үчүн брондоолор жок.');
        return;
    }

    const headers = ['ID', 'Аты-жөнү', 'Телефон', 'Email', 'Бөлмө', 'Келүү', 'Кетүү', 'Коноктор', 'Түн', 'Сумма', 'Статус', 'Дата'];
    const rows = bookings.map(b => [
        b.id, b.fullName, b.phone, b.email, b.roomName,
        b.checkin, b.checkout, b.guests, b.nights, b.total, b.status, b.createdAt
    ]);

    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
        csv += row.map(cell => `"${cell}"`).join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `bookings_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
}

// ========== SCROLL EFFECTS ==========
function setupScrollEffects() {
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop?.classList.add('visible');
        } else {
            backToTop?.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Close modals on outside click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});