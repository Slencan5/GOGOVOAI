

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('gogovoiForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input').value;
        const btn = form.querySelector('button');

        // Phản hồi trạng thái
        btn.innerText = 'Đang xử lý...';
        btn.style.opacity = '0.8';

        setTimeout(() => {
            alert(`Chào mừng bạn! GOGOVOI đã lưu email: ${email}. Hãy chờ đón những lộ trình sự nghiệp thú vị nhé!`);
            btn.innerText = 'Đăng ký';
            btn.style.opacity = '1';
            form.reset();
        }, 1200);
    });
});

// responsive
// Hàm đóng/mở Menu trên Mobile
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
    
    // Đổi icon từ bars sang xmark nếu muốn (tùy chọn)
    const icon = document.querySelector('.menu-toggle i');
    if (navMenu.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-xmark');
    } else {
        icon.classList.replace('fa-xmark', 'fa-bars');
    }
}

// Đóng menu khi click vào một đường link (tránh việc menu che khuất nội dung)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-menu').classList.remove('active');
        document.querySelector('.menu-toggle i').classList.replace('fa-xmark', 'fa-bars');
    });
});