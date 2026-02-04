/** * BÀI 1: XỬ LÝ SẢN PHẨM & TÌM KIẾM
 * Logic: Sử dụng .filter() để lọc mảng. 
 * Bảo mật: Sử dụng .textContent thay vì innerHTML cho dữ liệu input để tránh XSS Injection.
 */
const products = [
    { name: "Điện thoại iPhone 15", price: "20.990.000đ" },
    { name: "Laptop Macbook Air M2", price: "24.500.000đ" },
    { name: "Tai nghe Sony WH-1000XM5", price: "6.500.000đ" },
    { name: "Đồng hồ Apple Watch S9", price: "9.990.000đ" },
    { name: "Loa Bluetooth Marshall", price: "5.200.000đ" }
];

function renderProducts(data) {
    const container = document.getElementById('productGrid');
    if (!container) return;
    container.innerHTML = '';
    data.forEach(p => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `<h3>${p.name}</h3><p>${p.price}</p>`;
        container.appendChild(div);
    });
    document.getElementById('errorMsg').classList.toggle('hidden', data.length > 0);
}

document.getElementById('searchInput')?.addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase().trim();
    const filtered = products.filter(p => p.name.toLowerCase().includes(keyword));
    renderProducts(filtered);
});


/**
 * BÀI 2: VALIDATE FORM & LOCALSTORAGE
 * Logic: Sử dụng Regex kiểm tra định dạng email và độ mạnh mật khẩu.
 * Bảo mật: Chặn submit mặc định bằng preventDefault(). Lưu trữ JSON string vào LocalStorage.
 */
document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    const isAgreed = document.getElementById('terms').checked;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!emailRegex.test(email)) return alert("Email không hợp lệ!");
    if (!passRegex.test(pass)) return alert("Mật khẩu cần ít nhất 8 ký tự, có chữ hoa, thường và số!");
    if (!isAgreed) return alert("Bạn chưa đồng ý điều khoản!");

    localStorage.setItem('userData', JSON.stringify({ email, timestamp: new Date() }));
    alert("Đăng ký thành công!");
});

/**
 * BÀI 3: COUNTDOWN TIMER
 * Logic: setInterval giảm biến đếm mỗi 1000ms.
 * Memory Leak: Clear interval khi thời gian bằng 0 hoặc khi chuyển trang.
 */
let timeLeft = 600; // 10 phút
const timerEl = document.getElementById('timer');

if (timerEl) {
    const countdown = setInterval(() => {
        let min = Math.floor(timeLeft / 60);
        let sec = timeLeft % 60;
        timerEl.textContent = `${min}:${sec < 10 ? '0' : ''}${sec}`;

        if (timeLeft < 60) timerEl.classList.add('low-time');

        if (timeLeft <= 0) {
            clearInterval(countdown);
            alert("Hết giờ làm bài!");
        }
        timeLeft--;
    }, 1000);
}

// Khởi chạy
renderProducts(products);
const icons = ['🍎', '🍌', '🍇', '🍒', '🍎', '🍌', '🍇', '🍒'];
let flippedCards = [];
let matchedCount = 0;
let moves = 0;
const gameBoard = document.getElementById('game-board');

function initGame() {
    // Xáo trộn mảng (Fisher-Yates Shuffle)
    icons.sort(() => Math.random() - 0.5);
    
    gameBoard.innerHTML = '';
    icons.forEach((icon, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.icon = icon;
        card.innerHTML = `
            <div class="front">?</div>
            <div class="back">${icon}</div>
        `;
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

function flipCard() {
    if (flippedCards.length < 2 && !this.classList.contains('flip')) {
        this.classList.add('flip');
        flippedCards.push(this);
        
        if (flippedCards.length === 2) {
            moves++;
            document.getElementById('moves').innerText = moves;
            checkMatch();
        }
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.icon === card2.dataset.icon) {
        matchedCount += 2;
        flippedCards = [];
        if (matchedCount === icons.length) {
            setTimeout(() => alert(`Chúc mừng! Bạn thắng sau ${moves} lượt!`), 500);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flip');
            card2.classList.remove('flip');
            flippedCards = [];
        }, 1000);
    }
}

function resetGame() {
    moves = 0;
    matchedCount = 0;
    document.getElementById('moves').innerText = moves;
    initGame();
}

initGame();

