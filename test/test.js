// Dữ liệu chi tiết cho các ngành nghề (Đã cập nhật theo file Word)
const careerDataFull = [
  {
    id: 1,
    cat: "tech",
    name: "Kỹ sư Trí tuệ nhân tạo (AI Engineer)",
    desc: "Xây dựng thuật toán, mô hình học máy (Machine Learning) để máy tính 'tư duy' như người.",
    salary: "45tr - 100tr+ VNĐ/tháng",
    demand: "Cực cao (+48% hàng năm)",
    skills: "Toán cao cấp, Python, xác suất thống kê.",
    exam: "A00, A01",
    schools: [
      "ĐH Bách Khoa Hà Nội/TP.HCM",
      "ĐH Công nghệ (UET - ĐHQGHN)",
      "ĐH FPT (Mạnh về thực hành)",
    ],
  },
  {
    id: 2,
    cat: "tech",
    name: "Chuyên gia Khoa học dữ liệu (Data Scientist)",
    desc: "'Đào vàng' từ dữ liệu thô để đưa ra dự báo kinh doanh cho doanh nghiệp.",
    salary: "35tr - 80tr VNĐ/tháng",
    demand: "Rất cao, nhu cầu lớn từ các tập đoàn",
    skills: "SQL, R/Python, tư duy phản biện.",
    exam: "A00, D01",
    schools: [
      "ĐH Kinh tế Quốc dân (NEU)",
      "ĐH Kinh tế TP.HCM (UEH)",
      "ĐH Khoa học Tự nhiên (ĐHQG)",
    ],
  },
  {
    id: 3,
    cat: "tech",
    name: "Kỹ sư An ninh mạng (Cybersecurity)",
    desc: "'Vệ sĩ' không gian mạng, bảo vệ hệ thống khỏi hacker và rò rỉ dữ liệu.",
    salary: "30tr - 70tr VNĐ/tháng",
    demand: "Sống còn với mọi doanh nghiệp, tổ chức",
    skills: "Kiến thức mạng, mã hóa, đạo đức nghề nghiệp.",
    exam: "A00, A01",
    schools: [
      "Học viện Kỹ thuật Mật mã (KMA)",
      "Học viện An ninh",
      "Học viện Công nghệ Bưu chính Viễn thông (PTIT)",
    ],
  },
  {
    id: 4,
    cat: "hardware",
    name: "Kỹ sư Thiết kế Vi mạch & Bán dẫn",
    desc: "Thiết kế 'bộ não' cho điện thoại, máy tính. Ngành 'hot' nhất 2026.",
    salary: "30tr - 150tr VNĐ/tháng (Rất cao)",
    demand: "Chiến lược (Việt Nam là tâm điểm chuyển dịch toàn cầu)",
    skills:
      "Thiết kế mạch điện tử (VLSI), ngôn ngữ Verilog/VHDL, vật lý bán dẫn, kiên trì và tỉ mỉ cực độ.",
    exam: "A00, A01, D07",
    schools: ["ĐH Bách Khoa (Hà Nội/HCM)", "ĐHQG", "ĐH FPT"],
  },
  {
    id: 5,
    cat: "hardware",
    name: "Kỹ sư Hệ thống Robot & Tự động hóa",
    desc: "Chế tạo cánh tay robot, dây chuyền sản xuất không người lái.",
    salary: "25tr - 55tr VNĐ/tháng",
    demand: "Cao, phục vụ cách mạng công nghiệp 4.0",
    skills:
      "Lập trình PLC, điều khiển cánh tay Robot, thiết kế cơ khí (CAD/CAM), cảm biến và đo lường.",
    exam: "A00, A01",
    schools: ["ĐH Sư phạm Kỹ thuật", "ĐH Giao thông Vận tải"],
  },
  {
    id: 6,
    cat: "hardware",
    name: "Kỹ sư Xe điện & Công nghệ tự hành",
    desc: "Phát triển hệ thống pin và phần mềm lái tự động cho xe điện.",
    salary: "28tr - 60tr VNĐ/tháng",
    demand: "Tăng trưởng mạnh theo xu hướng năng lượng xanh",
    skills:
      "Hệ thống truyền động điện, quản lý Pin (BMS), lập trình nhúng, xử lý ảnh (cho xe tự hành).",
    exam: "A00, A01",
    schools: ["ĐH Bách Khoa", "VinUni"],
  },
];

let currentActiveId = null;
const drawer = document.getElementById("careerDrawer");
const drawerContent = document.getElementById("drawerContent");
const careerGrid = document.getElementById("careerGrid");

// Render danh sách thẻ ngành nghề
const renderCareers = (filterCat) => {
  careerGrid.innerHTML = "";
  const filtered =
    filterCat === "all"
      ? careerDataFull
      : careerDataFull.filter((item) => item.cat === filterCat);

  filtered.forEach((job) => {
    const div = document.createElement("div");
    div.className = "career-item";
    div.innerHTML = `
      <h3>${job.name}</h3>
      <p>${job.desc}</p>
      <div style="margin-top: 15px; font-weight: 600; color: var(--accent); font-size: 0.9rem;">
        <i class="fas fa-coins"></i> ${job.salary}
      </div>
    `;
    div.onclick = () => openDrawer(job, div);
    careerGrid.appendChild(div);
  });
};

// Hàm mở Drawer hiển thị chi tiết (Có thêm phần Trường đào tạo)
const openDrawer = (job, element) => {
  currentActiveId = job.id;

  // Highlight thẻ đang chọn
  document
    .querySelectorAll(".career-item")
    .forEach((el) => el.classList.remove("active-item"));
  element.classList.add("active-item");

  // Render danh sách trường
  let schoolsHTML = "";
  if (job.schools && job.schools.length > 0) {
    schoolsHTML = `
      <div class="drawer-section">
        <h4><i class="fas fa-university" style="color:var(--primary);"></i> Trường đào tạo tốt nhất</h4>
        <ul>
          ${job.schools.map((school) => `<li>${school}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  drawerContent.innerHTML = `
      <div class="drawer-section">
          <h3>${job.name}</h3>
          <p>${job.desc}</p>
      </div>
      <div class="drawer-section">
          <h4><i class="fas fa-money-bill-wave" style="color:var(--primary);"></i> Mức lương TB</h4>
          <p style="color: var(--accent); font-weight: 600;">${job.salary}</p>
      </div>
      <div class="drawer-section">
          <h4><i class="fas fa-chart-line" style="color:var(--primary);"></i> Nhu cầu thị trường</h4>
          <p>${job.demand}</p>
      </div>
      <div class="drawer-section">
          <h4><i class="fas fa-tools" style="color:var(--primary);"></i> Kỹ năng yêu cầu</h4>
          <p>${job.skills}</p>
      </div>
      <div class="drawer-section">
          <h4><i class="fas fa-graduation-cap" style="color:var(--primary);"></i> Khối xét tuyển</h4>
          <p><strong>${job.exam}</strong></p>
      </div>
      ${schoolsHTML}
  `;
  drawer.classList.add("active");
};

// Hàm đóng Drawer
const closeDrawer = () => {
  currentActiveId = null;
  drawer.classList.remove("active");
  document
    .querySelectorAll(".career-item")
    .forEach((el) => el.classList.remove("active-item"));
};

// Sự kiện đóng
document.querySelector(".close-drawer").onclick = closeDrawer;
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDrawer();
});

// Logic cho Tabs phân loại
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.onclick = () => {
    document.querySelector(".tab-btn.active").classList.remove("active");
    btn.classList.add("active");
    renderCareers(btn.dataset.category);
    closeDrawer(); // Đóng khung chi tiết khi chuyển tab
  };
});

// Logic Mobile Menu
function toggleMenu() {
  const navMenu = document.querySelector(".nav-menu");
  navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex";
  navMenu.style.flexDirection = "column";
  navMenu.style.position = "absolute";
  navMenu.style.top = "100%";
  navMenu.style.left = "0";
  navMenu.style.width = "100%";
  navMenu.style.background = "var(--white)";
  navMenu.style.padding = "20px";
  navMenu.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";
}

// Khởi tạo render lần đầu
document.addEventListener("DOMContentLoaded", () => {
  renderCareers("all");

  // Render các Thẻ Đột phá (Breakthrough) mockup
  const bGrid = document.getElementById("breakthroughGrid");
  const breakthroughData = [
    {
      icon: "fa-microchip",
      title: "Ngành Bán dẫn",
      desc: "Việt Nam đang trở thành điểm đến của các 'ông lớn' chip thế giới.",
    },
    {
      icon: "fa-brain",
      title: "Tâm lý trị liệu",
      desc: "Xã hội càng hiện đại, nhu cầu về sức khỏe tinh thần càng thiết yếu.",
    },
    {
      icon: "fa-shield-alt",
      title: "An ninh mạng",
      desc: "Trong thế giới phẳng, bảo mật dữ liệu là sống còn.",
    },
    {
      icon: "fa-leaf",
      title: "Logistics xanh",
      desc: "Chuyển đổi vận tải sang giảm phát thải là xu hướng bắt buộc toàn cầu.",
    },
  ];

  breakthroughData.forEach((b) => {
    bGrid.innerHTML += `
      <div class="break-card">
        <i class="fas ${b.icon}"></i>
        <h3>${b.title}</h3>
        <p>${b.desc}</p>
      </div>
    `;
  });
});
