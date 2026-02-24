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