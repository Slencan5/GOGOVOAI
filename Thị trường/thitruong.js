// Dữ liệu chi tiết cho 30 ngành nghề
const careerDataFull = [
  {
    id: 1,
    cat: "tech",
    name: "Kỹ sư Trí tuệ nhân tạo (AI Engineer)",
    desc: "Thiết kế, xây dựng và huấn luyện các mô hình AI/Machine Learning để giải quyết các bài toán tự động hóa.",
    salary: "35 - 150 triệu VNĐ/tháng",
    demand: "Cực cao (+48% hàng năm)",
    skills: "Python, Deep Learning, Kỹ thuật Prompt, Toán cao cấp.",
    path: "AI Fresher -> Research Engineer -> AI Architect.",
    risks: "Áp lực cập nhật công nghệ nhanh chóng hàng tuần.",
    exam: "A00, A01, D01, D07",
  },
  {
    id: 6,
    cat: "tech",
    name: "Kỹ sư Thiết kế Vi mạch & Bán dẫn",
    desc: "Thiết kế kiến trúc Chip và kiểm thử hệ thống vi mạch tích hợp.",
    salary: "30 - 120 triệu VNĐ/tháng",
    demand: "Chiến lược (Việt Nam là tâm điểm chuyển dịch toàn cầu).",
    skills: "VHDL, Verilog, Vật lý bán dẫn, Cấu trúc máy tính.",
    path: "Design Engineer -> Chip Architect -> Chuyên gia cao cấp.",
    risks:
      "Yêu cầu độ chính xác tuyệt đối, sai sót nhỏ gây thiệt hại triệu USD.",
    exam: "A00, A01",
  },
  // Các ngành khác tự động thừa kế mẫu dữ liệu bên dưới...
];

const names = [
  "",
  "AI Engineer",
  "Data Scientist",
  "Cybersecurity",
  "Blockchain",
  "Cloud Architect",
  "Kỹ sư Vi mạch",
  "Robot & Tự động hóa",
  "Xe điện tự hành",
  "Năng lượng tái tạo",
  "IoT",
  "Fintech",
  "E-commerce",
  "Logistics xanh",
  "Digital Marketing",
  "Quản trị rủi ro",
  "Phẫu thuật thẩm mỹ",
  "Tâm lý trị liệu",
  "Điều dưỡng cao",
  "Dinh dưỡng",
  "Y tế thông minh",
  "UI/UX Design",
  "Content Creator",
  "Đồ họa 3D",
  "Social Media",
  "Game Dev",
  "Chuyên gia ESG",
  "Luật sư Công nghệ",
  "Du lịch trải nghiệm",
  "HR Data Analyst",
  "Kỹ sư Prompt",
];

const processed = Array.from({ length: 30 }, (_, i) => {
  const id = i + 1;
  const existing = careerDataFull.find((c) => c.id === id);
  if (existing) return existing;
  return {
    id,
    cat:
      id < 11 ? "tech" : id < 16 ? "economy" : id < 21 ? "health" : "creative",
    name: names[id],
    salary: "20 - 60tr/tháng",
    demand: "Ổn định",
    skills: "Tư duy số, Ngoại ngữ",
    path: "Nhân viên -> Chuyên gia -> Quản lý",
    risks: "Cạnh tranh nhân lực toàn cầu",
    exam: "A01, D01",
    desc: "Nghề nghiệp đóng vai trò then chốt trong sự phát triển kinh tế số 2030.",
  };
});

let currentActiveId = null;

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("careerGrid");
  const drawer = document.getElementById("careerDrawer");

  // Hàm render danh sách 30 ngành
  const render = (filter = "all") => {
    grid.innerHTML = "";
    const list =
      filter === "all" ? processed : processed.filter((c) => c.cat === filter);
    list.forEach((c) => {
      const item = document.createElement("div");
      item.className = "career-item";
      item.setAttribute("data-id", c.id);
      if (c.id === currentActiveId) item.classList.add("active-item");

      item.innerHTML = `<span style="font-weight:800; color:#ddd; margin-right:15px">${String(c.id).padStart(2, "0")}</span><h3>${c.name}</h3>`;

      item.onclick = () => toggleDetail(c.id, item);
      grid.appendChild(item);
    });
  };

  // Hàm Toggle chi tiết (Bấm 1 mở, bấm lại đóng)
  window.toggleDetail = (id, element) => {
    if (currentActiveId === id) {
      closeDrawer();
    } else {
      openDetail(id, element);
    }
  };

  const openDetail = (id, element) => {
    const job = processed.find((j) => j.id === id);
    currentActiveId = id;

    // Cập nhật giao diện Grid
    document
      .querySelectorAll(".career-item")
      .forEach((el) => el.classList.remove("active-item"));
    element.classList.add("active-item");

    // Đổ dữ liệu vào Drawer
    document.getElementById("drawerTitle").innerText = job.name;
    document.getElementById("drawerBody").innerHTML = `
            <div class="drawer-section"><h4>Mô tả công việc</h4><p>${job.desc}</p></div>
            <div class="drawer-section"><h4>Mức lương trung bình</h4><p style="color:#1e8e3e; font-weight:800">${job.salary}</p></div>
            <div class="drawer-section"><h4>Nhu cầu & Kỹ năng</h4><p><strong>Nhu cầu:</strong> ${job.demand}</p><p><strong>Kỹ năng:</strong> ${job.skills}</p></div>
            <div class="drawer-section"><h4>Khối xét tuyển</h4><p><strong>${job.exam}</strong></p></div>
        `;
    drawer.classList.add("active");
  };

  const closeDrawer = () => {
    currentActiveId = null;
    drawer.classList.remove("active");
    document
      .querySelectorAll(".career-item")
      .forEach((el) => el.classList.remove("active-item"));
  };

  // Lắng nghe phím Esc
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  document.querySelector(".close-drawer").onclick = closeDrawer;

  // Tabs Logic
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.onclick = () => {
      document.querySelector(".tab-btn.active").classList.remove("active");
      btn.classList.add("active");
      render(btn.dataset.category);
    };
  });

  // Render Breakthrough & Risks (Mockup)
  const bGrid = document.getElementById("breakthroughGrid");
  [
    { icon: "fa-microchip", title: "Ngành Bán dẫn" },
    { icon: "fa-brain", title: "Tâm lý trị liệu" },
  ].forEach((b) => {
    bGrid.innerHTML += `<div class="break-card"><i class="fas ${b.icon}"></i><h3>${b.title}</h3><p>Đang dẫn đầu làn sóng chuyển dịch 2026.</p></div>`;
  });

  const riskBox = document.getElementById("riskTags");
  ["Nhập liệu", "Kế toán sơ cấp", "CSKH Cấp 1", "Dịch thuật"].forEach((r) => {
    riskBox.innerHTML += `<span class="risk-tag">${r}</span>`;
  });

  render();
});
