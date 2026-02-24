// Dữ liệu đầy đủ 30 ngành theo yêu cầu của bạn
const careerData = {
  "Công nghệ": [
    {
      id: 1,
      name: "Kỹ sư Trí tuệ nhân tạo (AI)",
      hot: true,
      path: [
        { t: "Số 0", s: ["Python cơ bản", "Toán rời rạc", "Cấu trúc dữ liệu"] },
        { t: "Thực chiến", s: ["Machine Learning", "NLP", "Computer Vision"] },
        { t: "Master", s: ["Transformers", "LLM Ops", "Ethics"] },
      ],
    },
    {
      id: 2,
      name: "Data Scientist",
      hot: false,
      path: [
        { t: "Nền tảng", s: ["SQL", "Xác suất thống kê", "Python Analytics"] },
      ],
    },
    {
      id: 3,
      name: "An ninh mạng (Cybersecurity)",
      hot: true,
      path: [
        { t: "Nền tảng", s: ["Linux", "Networking", "Security Fundamentals"] },
      ],
    },
    {
      id: 4,
      name: "Blockchain Developer",
      hot: false,
      path: [{ t: "Nền tảng", s: ["Cryptography", "Web3", "Smart Contracts"] }],
    },
    {
      id: 5,
      name: "Cloud Architect",
      hot: false,
      path: [{ t: "Nền tảng", s: ["AWS/Azure", "Docker", "Kubernetes"] }],
    },
    {
      id: 30,
      name: "Kỹ sư Prompt (AI Control)",
      hot: true,
      path: [{ t: "Nền tảng", s: ["NLP", "Logic Engineering", "AI Behavior"] }],
    },
  ],
  "Kỹ thuật cao": [
    {
      id: 6,
      name: "Kỹ sư Vi mạch & Bán dẫn",
      hot: true,
      path: [
        { t: "Cơ sở", s: ["Vật lý bán dẫn", "Điện tử số"] },
        { t: "Thiết kế", s: ["Verilog/VHDL", "Kiến trúc máy tính"] },
        { t: "Master", s: ["ASIC Design", "Physical Verification"] },
      ],
    },
    {
      id: 7,
      name: "Robot & Tự động hóa",
      hot: false,
      path: [{ t: "Cơ sở", s: ["C/C++", "Cơ học Robot", "ROS Framework"] }],
    },
    {
      id: 8,
      name: "Xe điện & Công nghệ tự hành",
      hot: true,
      path: [{ t: "Cơ sở", s: ["Control Systems", "Sensor Fusion"] }],
    },
    {
      id: 9,
      name: "Năng lượng tái tạo",
      hot: false,
      path: [{ t: "Cơ sở", s: ["Solar/Wind Tech", "Grid Integration"] }],
    },
    {
      id: 10,
      name: "Internet vạn vật (IoT)",
      hot: false,
      path: [{ t: "Cơ sở", s: ["MQTT", "Hardware Interface", "Firmware"] }],
    },
  ],
  "Kinh tế số": [
    {
      id: 11,
      name: "Chuyên gia Fintech",
      hot: true,
      path: [
        { t: "Cơ sở", s: ["Ngân hàng số", "API Payment", "Risk Analysis"] },
      ],
    },
    {
      id: 12,
      name: "Quản trị Thương mại điện tử",
      hot: false,
      path: [
        { t: "Cơ sở", s: ["Platform Ops", "Digital Marketing", "Logistics"] },
      ],
    },
    {
      id: 13,
      name: "Logistics & Supply Chain",
      hot: false,
      path: [{ t: "Cơ sở", s: ["Global Trade", "ERP Systems", "Kho bãi"] }],
    },
    {
      id: 14,
      name: "Digital Marketing",
      hot: false,
      path: [{ t: "Cơ sở", s: ["SEO", "Conversion Rate", "Content Ops"] }],
    },
    {
      id: 15,
      name: "Quản trị rủi ro & Tuân thủ",
      hot: false,
      path: [{ t: "Cơ sở", s: ["Audit", "Compliance", "Security Policy"] }],
    },
  ],
  "Sức khỏe": [
    {
      id: 16,
      name: "Phẫu thuật thẩm mỹ",
      hot: false,
      path: [{ t: "Y khoa", s: ["Giải phẫu học", "Nội trú chuyên sâu"] }],
    },
    {
      id: 17,
      name: "Tâm lý trị liệu",
      hot: true,
      path: [{ t: "Cơ sở", s: ["Lâm sàng", "Hành vi học", "Tham vấn"] }],
    },
    {
      id: 18,
      name: "Điều dưỡng công nghệ cao",
      hot: false,
      path: [{ t: "Cơ sở", s: ["Robotics Care", "Digital Health Records"] }],
    },
    {
      id: 19,
      name: "Chuyên gia Dinh dưỡng",
      hot: false,
      path: [{ t: "Cơ sở", s: ["Metabolism", "Clinical Nutrition"] }],
    },
    {
      id: 20,
      name: "Thiết bị y tế thông minh",
      hot: false,
      path: [{ t: "Cơ sở", s: ["Biomedical Engineering", "Sensors"] }],
    },
  ],
  "Sáng tạo": [
    {
      id: 21,
      name: "Thiết kế UI/UX",
      hot: true,
      path: [
        { t: "Thiết kế", s: ["User Research", "Figma Expert", "Prototyping"] },
      ],
    },
    {
      id: 22,
      name: "Sáng tạo nội dung (Creator)",
      hot: false,
      path: [{ t: "Media", s: ["Storytelling", "Video Production"] }],
    },
    {
      id: 23,
      name: "Đồ họa 3D & Kỹ xảo",
      hot: false,
      path: [{ t: "3D", s: ["Blender", "Unreal Engine", "VFX"] }],
    },
    {
      id: 24,
      name: "Quản lý Social Media",
      hot: false,
      path: [{ t: "Vận hành", s: ["Analytics", "Community Strategy"] }],
    },
    {
      id: 25,
      name: "Phát triển Game & VR/AR",
      hot: true,
      path: [{ t: "Game", s: ["Unity/C#", "XR Design", "Shaders"] }],
    },
  ],
  "Dịch vụ & Môi trường": [
    {
      id: 26,
      name: "Chuyên gia ESG (Bền vững)",
      hot: true,
      path: [{ t: "ESG", s: ["Carbon Credits", "Compliance Reporting"] }],
    },
    {
      id: 27,
      name: "Luật sư Công nghệ",
      hot: false,
      path: [{ t: "Luật", s: ["IP Law", "Data Privacy Law"] }],
    },
    {
      id: 28,
      name: "Du lịch trải nghiệm",
      hot: false,
      path: [{ t: "Dịch vụ", s: ["Experience Design", "Local Ops"] }],
    },
    {
      id: 29,
      name: "HR Data Analyst",
      hot: false,
      path: [{ t: "HR Tech", s: ["People Analytics", "PowerBI"] }],
    },
  ],
};

let activeId = null;
const overlay = document.getElementById("roadmapOverlay");

function initHub() {
  const hub = document.getElementById("roadmapHub");
  hub.innerHTML = "";

  for (const [catName, jobs] of Object.entries(careerData)) {
    const section = document.createElement("section");
    section.className = "category-section";
    section.innerHTML = `<h2 class="category-title">${catName}</h2>`;

    const grid = document.createElement("div");
    grid.className = "bento-grid";

    jobs.forEach((job) => {
      const item = document.createElement("div");
      item.className = `bento-item ${job.hot ? "hot" : ""}`;
      item.innerHTML = `
                <span style="opacity:0.1; font-weight:900; position:absolute; top:20px; left:20px; font-size:2rem">${job.id}</span>
                <h3>${job.name}</h3>
                <p style="font-size:0.8rem; margin-top:10px; color:#51525d">Khám phá Roadmap &rarr;</p>
            `;
      item.onclick = (e) => {
        e.stopPropagation();
        toggleRoadmap(job, item);
      };
      grid.appendChild(item);
    });

    section.appendChild(grid);
    hub.appendChild(section);
  }
}

function toggleRoadmap(job, element) {
  if (activeId === job.id) {
    closeOverlay();
  } else {
    openOverlay(job, element);
  }
}

function openOverlay(job, element) {
  activeId = job.id;
  document
    .querySelectorAll(".bento-item")
    .forEach((el) => el.classList.remove("active-item"));
  element.classList.add("active-item");

  document.getElementById("jobName").innerText = job.name;
  document.getElementById("jobId").innerText =
    `#${String(job.id).padStart(2, "0")}`;

  const flow = document.getElementById("roadmapContent");
  flow.innerHTML = job.path
    .map(
      (step, idx) => `
        <div class="milestone">
            <div class="milestone-num">${idx + 1}</div>
            <div class="milestone-card">
                <h4>${step.t}</h4>
                <ul>${step.s.map((s) => `<li>${s}</li>`).join("")}</ul>
            </div>
        </div>
    `,
    )
    .join("");

  overlay.style.display = "block";
  setTimeout(() => {
    overlay.classList.add("active");
  }, 10);
  document.body.style.overflow = "hidden";
}

function closeOverlay() {
  if (!activeId) return; // Bảo vệ: Nếu đang đóng rồi thì không chạy tiếp
  activeId = null;
  overlay.classList.remove("active");
  setTimeout(() => {
    overlay.style.display = "none";
  }, 400);
  document.body.style.overflow = "auto";
  document
    .querySelectorAll(".bento-item")
    .forEach((el) => el.classList.remove("active-item"));
}

// FIX TRIỆT ĐỂ LỖI PHÍM ESC: Chỉ chạy khi Overlay đang Active
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const isOverlayOpen = overlay.classList.contains("active");
    if (isOverlayOpen) closeOverlay();
  }
});

document.getElementById("closeBtn").onclick = closeOverlay;
initHub();
