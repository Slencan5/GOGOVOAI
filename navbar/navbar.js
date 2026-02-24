// Quản lý việc đóng/mở menu trên các thiết bị màn hình nhỏ
function toggleMenu() {
  const navMenu = document.querySelector(".nav-menu");
  const icon = document.querySelector(".menu-toggle i");

  // Bật/tắt trạng thái hiển thị
  navMenu.classList.toggle("active");

  // Đổi icon từ 3 gạch (bars) sang dấu X (xmark) và ngược lại
  if (navMenu.classList.contains("active")) {
    icon.classList.replace("fa-bars", "fa-xmark");
  } else {
    icon.classList.replace("fa-xmark", "fa-bars");
  }
}

// Tự động đóng menu nếu người dùng click vào một đường link
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    const navMenu = document.querySelector(".nav-menu");
    const icon = document.querySelector(".menu-toggle i");

    if (navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
      icon.classList.replace("fa-xmark", "fa-bars");
    }
  });
});
