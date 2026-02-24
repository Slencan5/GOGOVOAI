/**
 * Xử lý sự kiện click vào Card nhân sự
 * Dành cho giao diện cảm ứng (Mobile/Tablet)
 */
function handleCardClick(element) {
    // Kiểm tra nếu là thiết bị di động/tablet (thông qua chiều rộng màn hình)
    if (window.innerWidth <= 1024) {
        
        // Nếu card đã active thì tắt đi
        if (element.classList.contains('active')) {
            element.classList.remove('active');
        } else {
            // Tắt tất cả các card khác đang active trước khi bật card mới
            document.querySelectorAll('.member-card').forEach(card => {
                card.classList.remove('active');
            });
            
            // Bật card hiện tại
            element.classList.add('active');
        }
    }
}

// Ngăn chặn sự kiện click lan tỏa nếu cần thiết (ví dụ click vào link trong bio)
document.querySelectorAll('.socials i').forEach(icon => {
    icon.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});