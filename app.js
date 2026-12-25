const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbyLBQG-RZr_S3sctVa8cG8uY2eYvV_SPSJqZSmQUpfyxE9vlEucms9UgplSA-hNI1zR/exec";

const COMPETITION_DATA = [
  { id: "travel", name: "ROBOT TRAVEL CHIANG MAI", emoji: "🤖", img: "assets/bot-travel.png", teamSize: "ประเภททีม ทีมละ 2 คน", divisions: [{ name: "รุ่นประถมศึกษา (Junior)", fee: 1200 }, { name: "รุ่นมัธยมศึกษา (Senior)", fee: 1500 }], format: "หุ่นยนต์อัตโนมัติปฏิบัติภารกิจท่องเที่ยวและขนส่งตามจุดสำคัญในจังหวัดเชียงใหม่", size: "ไม่เกิน 25 x 25 x 25 ซม. น้ำหนักไม่เกิน 1,500 กรัม", scoring: "นับคะแนนจากการทำภารกิจสำเร็จและเวลาที่ใช้น้อยที่สุด", pdfUrl: "#", bracketUrl: "" },
  { id: "soccer", name: "SOCCER 2V2", emoji: "⚽", img: "assets/bot-soccer.png", teamSize: "ประเภททีม ทีมละ 2 คน", divisions: [{ name: "รุ่น Junior (ไม่เกิน 12 ปี)", fee: 1500 }, { name: "รุ่น Open (ไม่จำกัดอายุ)", fee: 1800 }], format: "แข่งขันฟุตบอลหุ่นยนต์บังคับมือประเภททีม 2 ต่อ 2 ครึ่งละ 3 นาที", size: "เส้นผ่านศูนย์กลางไม่เกิน 22 ซม. น้ำหนักไม่เกิน 1,000 กรัม", scoring: "ทีมที่ทำประตูได้มากกว่าเมื่อหมดเวลาจะเป็นฝ่ายชนะ", pdfUrl: "#", bracketUrl: "" },
  { id: "sumo", name: "SUMO ROBOT", emoji: "🥋", img: "assets/bot-sumo.png", teamSize: "ประเภทเดี่ยว", divisions: [{ name: "500g RC Sumo", fee: 900 }, { name: "1,000g RC Sumo", fee: 900 }, { name: "1,000g Auto Sumo", fee: 1000 }], format: "ดันหุ่นยนต์คู่ต่อสู้ให้ออกนอกเวทีโดเฮียว ชนะ 2 ใน 3 ยก", size: "ฐานไม่เกิน 15x15 ซม. (500g) และ 20x20 ซม. (1,000g)", scoring: "ได้ 1 แต้มเมื่อดันคู่ต่อสู้ออกนอกเส้นขาว", pdfUrl: "#", bracketUrl: "" },
  { id: "linetracing", name: "LINE TRACING", emoji: "🛤️", img: "assets/bot-linetracing.png", teamSize: "ประเภทเดี่ยว", divisions: [{ name: "รุ่นประถมศึกษา (Junior)", fee: 900 }, { name: "รุ่นมัธยมศึกษา (Senior)", fee: 900 }], format: "หุ่นยนต์อัตโนมัติวิ่งตามเส้นทางวิบากสู่เส้นชัยให้เร็วที่สุด", size: "ไม่เกิน 20 x 25 ซม. ไม่จำกัดความสูง", scoring: "ตัดสินจากเวลาที่วิ่งเข้าเส้นชัยน้อยที่สุด", pdfUrl: "#", bracketUrl: "" },
  { id: "ringmaster", name: "RINGMASTER", emoji: "⭕", img: "assets/bot-ringmaster.png", teamSize: "ประเภททีม ทีมละ 2 คน", divisions: [{ name: "รุ่น Junior", fee: 1500 }, { name: "รุ่น Advanced", fee: 1800 }], format: "บังคับหุ่นยนต์คีบและวางห่วงลงบนเสาคะแนนภายใน 3 นาที", size: "เริ่มต้นไม่เกิน 25 x 25 x 25 ซม.", scoring: "นับคะแนนตามจำนวนห่วงและระดับความสูงของเสา", pdfUrl: "#", bracketUrl: "" },
  { id: "ros", name: "ROS CHALLENGE", emoji: "⚙️", img: "assets/bot-ros.png", teamSize: "ประเภททีม ทีมละ 2-4 คน", divisions: [{ name: "รุ่นมัธยมปลาย / อาชีวะ / อุดมศึกษา", fee: 1800 }], format: "พัฒนาระบบหุ่นยนต์อัตโนมัติด้วย ROS เพื่อสร้างแผนที่และนำทาง", size: "ไม่เกิน 40 x 40 x 50 ซม.", scoring: "ความแม่นยำของการสร้างแผนที่และการหลบหลีกสิ่งกีดขวาง", pdfUrl: "#", bracketUrl: "" },
  { id: "aiselfdriving", name: "AI SELF DRIVING CAR", emoji: "🚗", img: "assets/bot-aicar.png", teamSize: "ประเภทเดี่ยว", divisions: [{ name: "รุ่น Open (อายุ 13–22 ปี)", fee: 1800 }], format: "รถยนต์ไร้คนขับประมวลผลภาพด้วย AI ตรวจจับเลนถนนและป้ายจราจร", size: "ฐานล้อมาตรฐาน 1/10 หรือ 1/16", scoring: "ความถูกต้องตามกฎจราจรและความเร็วเข้าเส้นชัย", pdfUrl: "#", bracketUrl: "" }
];

const SCHEDULE_DATA = {
  day1: [
    { time: "08:00 - 09:00", title: "ลงทะเบียนและตรวจสภาพหุ่นยนต์ (Check-in)", desc: "รายงานตัว ณ อาคารสายธารธรรม และเปิดสนามซ้อม" },
    { time: "09:00 - 09:30", title: "พิธีเปิดการแข่งขัน PYRC 2027", desc: "กล่าวเปิดงานอย่างเป็นทางการและชี้แจงกติกา" },
    { time: "09:30 - 12:00", title: "การแข่งขันรอบคัดเลือกช่วงเช้า", desc: "เริ่มการแข่งขันเก็บคะแนนรอบคัดเลือก" },
    { time: "12:00 - 13:00", title: "พักรับประทานอาหารกลางวัน", desc: "ปิดสนามแข่งขันชั่วคราว" },
    { time: "13:00 - 16:30", title: "การแข่งขันรอบคัดเลือกช่วงบ่าย", desc: "แข่งขันคัดเลือกทีมเข้าสู่รอบชิงชนะเลิศ" }
  ],
  day2: [
    { time: "08:30 - 09:00", title: "เปิดสนามซ้อมและเตรียมความพร้อม", desc: "ตรวจสอบความพร้อมของหุ่นยนต์ก่อนเริ่มแข่ง" },
    { time: "09:00 - 12:00", title: "การแข่งขันรอบน็อกเอาต์ (Knockout)", desc: "แข่งขันแบบแพ้คัดออกเข้าสู่รอบรองชนะเลิศ" },
    { time: "12:00 - 13:00", title: "พักรับประทานอาหารกลางวัน", desc: "ปิดสนามแข่งขันชั่วคราว" },
    { time: "13:00 - 16:00", title: "การแข่งขันรอบชิงชนะเลิศ (Finals)", desc: "การแข่งขันคู่ชิงชนะเลิศทุกรายการบนเวทีกลาง" },
    { time: "16:00 - 17:30", title: "พิธีมอบรางวัลและปิดการแข่งขัน", desc: "มอบถ้วยรางวัล เหรียญรางวัล และถ่ายภาพที่ระลึก" }
  ]
};

let applicantsList = [];

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initLogoSecretClick();
  initCountdown("2027-03-27T08:30:00");
  renderCategories();
  renderSchedule("day1");
  populateFormSelects();
  renderApplicantsTable(applicantsList);
  initDriftingLeaves();
  loadSavedAdminSettings();
});

function navigateTo(targetId) {
  document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));
  const targetSection = document.getElementById(targetId);
  if (targetSection) targetSection.classList.add("active");
  const activeLink = document.querySelector(`.nav-link[data-target="${targetId}"]`);
  if (activeLink) activeLink.classList.add("active");
  document.getElementById("nav-menu").classList.remove("show");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initNavigation() {
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(link.getAttribute("data-target"));
    });
  });
  const menuBtn = document.getElementById("mobile-menu-btn");
  if (menuBtn) menuBtn.addEventListener("click", () => document.getElementById("nav-menu").classList.toggle("show"));
}

function initLogoSecretClick() {
  const logo = document.getElementById("brand-logo");
  if (!logo) return;
  let clickTimer = null;

  logo.addEventListener("click", () => {
    if (clickTimer === null) {
      clickTimer = setTimeout(() => {
        clickTimer = null;
        navigateTo("home");
      }, 260);
    } else {
      clearTimeout(clickTimer);
      clickTimer = null;
      if (localStorage.getItem("pyrc_admin_logged_in") === "true") {
        openModal("admin-dashboard-modal");
      } else {
        openModal("admin-login-modal");
      }
    }
  });
}

let countdownInterval;
function initCountdown(targetDateStr) {
  if (countdownInterval) clearInterval(countdownInterval);
  const targetTime = new Date(targetDateStr).getTime();
  if (isNaN(targetTime)) return;

  function setFlipValue(cardId, newVal) {
    const cardEl = document.getElementById(cardId);
    if (!cardEl) return;

    const topSpan = cardEl.querySelector(".flip-top span");
    const bottomSpan = cardEl.querySelector(".flip-bottom span");
    const frontSpan = cardEl.querySelector(".flip-leaf-front span");
    const backSpan = cardEl.querySelector(".flip-leaf-back span");

    const nextStr = String(Math.max(0, newVal)).padStart(2, "0");
    const currStr = topSpan.textContent;

    if (currStr !== nextStr) {
      // ตั้งค่าเลขเก่าบนแผ่นพับหน้า และเลขใหม่บนครึ่งบนกับแผ่นพับหลัง
      frontSpan.textContent = currStr;
      backSpan.textContent = nextStr;
      topSpan.textContent = nextStr;
      bottomSpan.textContent = currStr;

      cardEl.classList.remove("is-flipping");
      void cardEl.offsetWidth;
      cardEl.classList.add("is-flipping");

      // เมื่อพับลงสุดแล้ว อัปเดตครึ่งล่างเป็นเลขใหม่ให้ตรงกัน
      setTimeout(() => {
        bottomSpan.textContent = nextStr;
        cardEl.classList.remove("is-flipping");
      }, 540);
    }
  }

  function updateTimer() {
    const diff = targetTime - new Date().getTime();
    if (diff <= 0) {
      ["flip-days", "flip-hours", "flip-mins", "flip-secs"].forEach(id => setFlipValue(id, 0));
      return;
    }
    setFlipValue("flip-days", Math.floor(diff / 86400000));
    setFlipValue("flip-hours", Math.floor((diff % 86400000) / 3600000));
    setFlipValue("flip-mins", Math.floor((diff % 3600000) / 60000));
    setFlipValue("flip-secs", Math.floor((diff % 60000) / 1000));
  }

  updateTimer();
  countdownInterval = setInterval(updateTimer, 1000);
}


function renderCategories() {
  const container = document.getElementById("categories").querySelector(".container");
  let grid = container.querySelector(".categories-grid");
  if (!grid) { grid = document.createElement("div"); grid.className = "categories-grid"; container.appendChild(grid); }
  grid.innerHTML = COMPETITION_DATA.map((cat, idx) => `
    <div class="category-card" onclick="openRuleModal(${idx})">
      <div class="category-mascot">
        <img src="${cat.img}" alt="${cat.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
        <span style="display:none; font-size:4rem;">${cat.emoji}</span>
      </div>
      <h3>${cat.name}</h3>
      <span class="category-badge">${cat.teamSize}</span>
    </div>
  `).join("");
}

function openRuleModal(index) {
  const cat = COMPETITION_DATA[index];
  const imgEl = document.getElementById("modal-rule-img");
  imgEl.src = cat.img; imgEl.style.display = "inline-block";
  imgEl.onerror = () => { imgEl.style.display = "none"; };
  document.getElementById("modal-rule-title").textContent = cat.name;
  document.getElementById("modal-rule-subtitle").textContent = cat.name;
  document.getElementById("modal-rule-meta").textContent = `${cat.teamSize} • ` + cat.divisions.map(d => `${d.name}: ${d.fee.toLocaleString()} บ.`).join(" | ");
  document.getElementById("modal-rule-details").innerHTML = `<p><strong>1. รูปแบบการแข่งขัน:</strong> ${cat.format}</p><p><strong>2. ขนาด:</strong> ${cat.size}</p><p><strong>3. การนับคะแนน:</strong> ${cat.scoring}</p>`;
  openModal("rule-modal");
}

function renderSchedule(dayKey) {
  const container = document.getElementById("schedule").querySelector(".container");
  let listBox = document.getElementById("schedule-list-box");
  if (!listBox) { listBox = document.createElement("div"); listBox.id = "schedule-list-box"; listBox.className = "glass-card"; container.appendChild(listBox); }
  const items = SCHEDULE_DATA[dayKey] || [];
  listBox.innerHTML = items.map(item => `
    <div class="schedule-item"><div class="schedule-time">${item.time}</div><div class="schedule-detail"><h4>${item.title}</h4><p>${item.desc}</p></div></div>
  `).join("");
}

function switchScheduleDay(dayKey, btn) {
  document.querySelectorAll(".schedule-tabs .tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderSchedule(dayKey);
}

function populateFormSelects() {
  const selects = ["reg-category-select", "applicant-category-filter", "bracket-category-select", "admin-bracket-cat"];
  COMPETITION_DATA.forEach(cat => {
    selects.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML += `<option value="${id === 'applicant-category-filter' ? cat.name : cat.id}">${cat.name}</option>`;
    });
  });
}

function updateRegDivisions() {
  const cat = COMPETITION_DATA.find(c => c.id === document.getElementById("reg-category-select").value);
  const divSelect = document.getElementById("reg-division-select");
  divSelect.innerHTML = '<option value="">- กรุณาเลือกรุ่น -</option>';
  if (cat) cat.divisions.forEach(d => divSelect.innerHTML += `<option value="${d.name}" data-fee="${d.fee}">${d.name} (${d.fee.toLocaleString()} บาท)</option>`);
  updateFeeDisplay();
}

function updateFeeDisplay() {
  const divSelect = document.getElementById("reg-division-select");
  const opt = divSelect.options[divSelect.selectedIndex];
  const fee = opt ? opt.getAttribute("data-fee") : 0;
  document.getElementById("total-fee-display").textContent = fee ? `${Number(fee).toLocaleString()} บาท` : "0 บาท";
}

function calculateAge(dobInput, targetAgeId) {
  if (!dobInput.value) return;
  const dob = new Date(dobInput.value), compDate = new Date("2027-03-27");
  let age = compDate.getFullYear() - dob.getFullYear();
  if (compDate.getMonth() < dob.getMonth() || (compDate.getMonth() === dob.getMonth() && compDate.getDate() < dob.getDate())) age--;
  document.getElementById(targetAgeId).value = Math.max(0, age);
}

function toggleReceiptFields() {
  document.getElementById("receipt-fields-container").classList.toggle("hidden", !document.getElementById("need-receipt-checkbox").checked);
}

function renderApplicantsTable(data) {
  const tbody = document.getElementById("applicants-table-body");
  if (!tbody) return;
  if (!data.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">ยังไม่มีรายชื่อผู้สมัคร</td></tr>';
    return;
  }
  tbody.innerHTML = data.map((item, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${item.category}</td>
      <td><strong>${item.team}</strong></td>
      <td>${item.members}</td>
      <td>${item.coach}</td>
      <td>${item.school}</td>
    </tr>
  `).join("");
}

function filterApplicants() {
  const cat = document.getElementById("applicant-category-filter").value;
  const kw = document.getElementById("applicant-search-input").value.toLowerCase();
  const filtered = applicantsList.filter(item =>
    (cat === "ALL" || item.category.includes(cat)) &&
    (item.team.toLowerCase().includes(kw) || item.school.toLowerCase().includes(kw) || item.coach.toLowerCase().includes(kw))
  );
  renderApplicantsTable(filtered);
}

function updateBracketDivisions() {
  const cat = COMPETITION_DATA.find(c => c.id === document.getElementById("bracket-category-select").value);
  const divSelect = document.getElementById("bracket-division-select");
  divSelect.innerHTML = '<option value="">-- กรุณาเลือกรุ่น --</option>';
  if (cat) cat.divisions.forEach(d => divSelect.innerHTML += `<option value="${d.name}">${d.name}</option>`);
}

function loadBracketEmbed() {
  const cat = COMPETITION_DATA.find(c => c.id === document.getElementById("bracket-category-select").value);
  const box = document.getElementById("results").querySelector(".placeholder-text").parentElement;
  box.innerHTML = (cat && cat.bracketUrl)
    ? `<iframe src="${cat.bracketUrl}" class="bracket-iframe"></iframe>`
    : `<p class="placeholder-text">⏳ อยู่ระหว่างจัดสายการแข่งขันสำหรับรุ่นที่เลือก (อัปเดตเร็ว ๆ นี้)</p>`;
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("hidden");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
}

function openThankYouModal() { openModal("thankyou-modal"); }



function handleAdminLogout() {
  localStorage.removeItem("pyrc_admin_logged_in");
  closeModal("admin-dashboard-modal");
  alert("🔒 ออกจากระบบหลังบ้านเรียบร้อยแล้ว");
}

function switchAdminTab(panelId, btn) {
  document.querySelectorAll(".admin-tabs .tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".admin-panel").forEach(p => p.classList.add("hidden"));
  const target = document.getElementById(panelId);
  if (target) target.classList.remove("hidden");
}

function previewAdminLogo(input, selector) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = document.querySelector(selector);
      if (img) {
        img.src = e.target.result;
        img.style.display = "inline-block";
        if (img.nextElementSibling) img.nextElementSibling.style.display = "none";
      }
      try {
        localStorage.setItem("saved_logo_" + selector, e.target.result);
      } catch (err) {
        alert("⚠️ รูปโลโก้มีขนาดไฟล์ใหญ่เกินไป (แนะนำขนาดไม่เกิน 500KB)");
      }
    };
    reader.readAsDataURL(input.files[0]);
  }
}

async function handleAdminLogin(e) {
  e.preventDefault();
  const user = document.getElementById("admin-user").value.trim();
  const pass = document.getElementById("admin-pass").value.trim();

  // หากยังไม่ได้ใส่ลิงก์ Google Sheets ให้ใช้รหัสสำรอง
  if (!GAS_WEB_APP_URL) {
    if (user === "admin" && pass === "pyrc2027") {
      localStorage.setItem("pyrc_admin_logged_in", "true");
      closeModal("admin-login-modal");
      openModal("admin-dashboard-modal");
    } else {
      alert("❌ ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
    }
    return;
  }

  // เช็กรหัสผ่านกับแท็บ AdminConfig ใน Google Sheets
  try {
    const res = await fetch(GAS_WEB_APP_URL, {
      method: "POST",
      body: JSON.stringify({ action: "login", user, pass })
    });
    const result = await res.json();
    if (result.status === "success") {
      localStorage.setItem("pyrc_admin_logged_in", "true");
      closeModal("admin-login-modal");
      openModal("admin-dashboard-modal");
    } else {
      alert("❌ " + (result.message || "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"));
    }
  } catch (err) {
    alert("⚠️ เชื่อมต่อระบบหลังบ้านไม่สำเร็จ: " + err.message);
  }
}

async function saveAdminSettings() {
  const settingsObj = {
    status: document.getElementById("admin-reg-status")?.value || "OPEN",
    target: document.getElementById("admin-countdown-target")?.value || "",
    regDate: document.getElementById("admin-reg-date-input")?.value.trim() || "",
    announce: document.getElementById("admin-announcement-input")?.value.trim() || "",
    homeTitle: document.getElementById("admin-home-title-input")?.value.trim() || "",
    homeDesc: document.getElementById("admin-home-desc-input")?.value.trim() || ""
  };

  applySettingsToUI(settingsObj);
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(settingsObj));

  // ส่งไปบันทึกทับลงแท็บ Settings ใน Google Sheets เพื่อให้ซิงก์ทุกเครื่อง
  if (GAS_WEB_APP_URL) {
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({ action: "saveSettings", settings: settingsObj })
      });
      alert("✅ บันทึกและซิงก์ข้อมูลขึ้น Google Sheets สำเร็จ! (ทุกเครื่องจะเห็นค่านี้ทันที)");
    } catch (err) {
      alert("⚠️ บันทึกในเครื่องแล้ว แต่ส่งขึ้น Google Sheets ไม่สำเร็จ: " + err.message);
    }
  } else {
    alert("✅ บันทึกในเครื่องนี้แล้ว (กรุณาใส่ GAS_WEB_APP_URL เพื่อซิงก์ข้ามเครื่อง)");
  }
}

function applySettingsToUI(data) {
  if (!data) return;
  if (data.status && document.getElementById("admin-reg-status")) {
    document.getElementById("admin-reg-status").value = data.status;
    const closedBox = document.getElementById("registration-closed-box");
    if (closedBox) closedBox.classList.toggle("hidden", data.status === "OPEN");
  }
  if (data.target && document.getElementById("admin-countdown-target")) {
    document.getElementById("admin-countdown-target").value = data.target;
    const cleanTarget = data.target.length === 16 ? data.target + ":00" : data.target;
    initCountdown(cleanTarget);
  }
  if (data.regDate) {
    if (document.getElementById("admin-reg-date-input")) document.getElementById("admin-reg-date-input").value = data.regDate;
    if (document.getElementById("reg-date-text")) document.getElementById("reg-date-text").textContent = data.regDate;
  }
  const bar = document.getElementById("announcement-bar");
  const barText = document.getElementById("announcement-text");
  if (bar && barText && data.announce !== undefined) {
    if (document.getElementById("admin-announcement-input")) document.getElementById("admin-announcement-input").value = data.announce;
    if (data.announce) {
      barText.textContent = "📢 | " + data.announce;
      bar.classList.remove("hidden");
    } else {
      bar.classList.add("hidden");
    }
  }
  if (data.homeTitle) {
    if (document.getElementById("admin-home-title-input")) document.getElementById("admin-home-title-input").value = data.homeTitle;
    if (document.getElementById("home-about-title")) document.getElementById("home-about-title").textContent = data.homeTitle;
  }
  if (data.homeDesc) {
    if (document.getElementById("admin-home-desc-input")) document.getElementById("admin-home-desc-input").value = data.homeDesc;
    if (document.getElementById("home-about-desc")) document.getElementById("home-about-desc").innerHTML = data.homeDesc.replace(/\n/g, "<br>");
  }
}

async function loadSavedAdminSettings() {
  // 1. โหลดค่าจากในเครื่องขึ้นมาแสดงก่อนทันทีเพื่อความรวดเร็ว
  const raw = localStorage.getItem("pyrc_admin_settings");
  if (raw) applySettingsToUI(JSON.parse(raw));

  // 2. ดึงค่าล่าสุดจาก Google Sheets มาอัปเดตทับ (ซิงก์ออนไลน์ทุกเครื่อง)
  if (GAS_WEB_APP_URL) {
    try {
      const res = await fetch(GAS_WEB_APP_URL);
      const result = await res.json();
      if (result.status === "success") {
        if (result.settings && Object.keys(result.settings).length > 0) {
          applySettingsToUI(result.settings);
          localStorage.setItem("pyrc_admin_settings", JSON.stringify(result.settings));
        }
        if (result.applicants && result.applicants.length > 0) {
          applicantsList = result.applicants;
          renderApplicantsTable(applicantsList);
        }
      }
    } catch (e) {
      console.error("Sync Google Sheets failed:", e);
    }
  }
}


function saveAdminBracket() {
  const cat = COMPETITION_DATA.find(c => c.id === document.getElementById("admin-bracket-cat").value);
  if (cat) {
    cat.bracketUrl = document.getElementById("admin-bracket-url").value.trim();
    alert(`✅ อัปเดตสายการแข่งขัน ${cat.name} เรียบร้อยแล้ว`);
  }
}

function initDriftingLeaves() {
  const container = document.getElementById("falling-leaves-container");
  if (!container) return;
  function spawnLeaf() {
    const leaf = document.createElement("div");
    leaf.className = "drifting-leaf";
    const size = Math.random() * 8 + 8;
    const duration = Math.random() * 4 + 8;
    leaf.style.width = `${size}px`;
    leaf.style.height = `${size * 0.55}px`;
    leaf.style.top = `${Math.random() * 25 - 5}%`;
    leaf.style.left = `${Math.random() * 12 - 4}%`;
    leaf.style.animationDuration = `${duration}s`;
    container.appendChild(leaf);
    setTimeout(() => leaf.remove(), duration * 1000);
    setTimeout(spawnLeaf, Math.random() * 2500 + 2000);
  }
  spawnLeaf();
  setTimeout(spawnLeaf, 1500);
}


// =========================================================
// ระบบส่งฟอร์มรับสมัครและอัปโหลดสลิปเข้า Google Drive / Sheets
// =========================================================
async function handleRegistrationSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = document.getElementById("submit-reg-btn");
  const slipInput = document.getElementById("slip-file-input");

  if (!GAS_WEB_APP_URL) {
    alert("⚠️ ยังไม่ได้ตั้งค่าลิงก์ GAS_WEB_APP_URL ในไฟล์ app.js");
    return;
  }

  // เปลี่ยนสถานะปุ่มป้องกันการกดซ้ำระหว่างอัปโหลด
  const originalBtnText = btn.textContent;
  btn.disabled = true;
  btn.textContent = "⏳ กำลังอัปโหลดสลิปและบันทึกข้อมูล...";

  try {
    // 1. แปลงไฟล์รูปสลิปเป็น Base64
    let slipBase64 = "";
    let slipType = "";
    if (slipInput && slipInput.files && slipInput.files[0]) {
      const file = slipInput.files[0];
      if (file.size > 5 * 1024 * 1024) {
        throw new Error("ขนาดไฟล์สลิปใหญ่เกิน 5MB กรุณาย่อขนาดภาพก่อนอัปโหลด");
      }
      slipType = file.type;
      slipBase64 = await fileToBase64(file);
    }

    // 2. รวบรวมข้อมูลผู้เข้าแข่งขันและข้อมูลใบเสร็จ
    const fd = new FormData(form);
    const catSelect = document.getElementById("reg-category-select");
    const categoryName = catSelect.options[catSelect.selectedIndex]?.text || fd.get("category");

    const m1 = `${fd.get("member1Name")} (อายุ ${fd.get("member1Age") || "-"} ปี, เสื้อ ${fd.get("member1ShirtSize")}, โทร ${fd.get("member1Phone") || "-"})`;
    const m2Name = fd.get("member2Name")?.trim();
    const m2 = m2Name ? `${m2Name} (อายุ ${fd.get("member2Age") || "-"} ปี, เสื้อ ${fd.get("member2ShirtSize")}, โทร ${fd.get("member2Phone") || "-"})` : "";

    const needReceipt = document.getElementById("need-receipt-checkbox")?.checked ? "ต้องการ" : "ไม่ต้องการ";
    const receiptDelivery = form.querySelector('input[name="receiptDelivery"]:checked')?.value || "";
    const taxInfo = needReceipt === "ต้องการ"
      ? `ชื่อ: ${fd.get("taxName")} | ที่อยู่: ${fd.get("taxAddress")} | เลขผู้เสียภาษี: ${fd.get("taxId") || "-"} | โทร: ${fd.get("taxPhone") || "-"} | อีเมล: ${fd.get("taxEmail") || "-"} | รับแบบ: ${receiptDelivery}`
      : "-";

    const payload = {
      action: "register",
      category: categoryName,
      division: fd.get("division"),
      teamName: fd.get("teamName"),
      coachName: fd.get("coachName"),
      institution: fd.get("institution"),
      coachPhone: fd.get("coachPhone"),
      coachEmail: fd.get("coachEmail"),
      coachShirt: fd.get("coachShirtSize"),
      member1: m1,
      member2: m2,
      slipBase64: slipBase64,
      slipType: slipType,
      needReceipt: needReceipt,
      taxInfo: taxInfo,
      note: fd.get("note") || "-"
    };

    // 3. ส่งข้อมูลไปยัง Google Apps Script
    const res = await fetch(GAS_WEB_APP_URL, {
      method: "POST",
      body: JSON.stringify(payload)
    });
    const result = await res.json();

    if (result.status === "success") {
      form.reset();
      updateFeeDisplay();
      toggleReceiptFields();
      openThankYouModal(); // เปิดหน้าต่างขอบคุณและ QR Code กลุ่ม LINE OpenChat
    } else {
      throw new Error(result.message || "เกิดข้อผิดพลาดในการบันทึกข้อมูล");
    }
  } catch (err) {
    alert("❌ ไม่สามารถลงทะเบียนได้: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = originalBtnText;
  }
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = error => reject(error);
  });
}


// =========================================================
// ระบบอัปโหลดและซิงก์ QR Code รับชำระเงินจากหน้าหลังบ้าน
// =========================================================
let uploadedQrBase64 = "";

function previewAdminQr(input) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = function (e) {
      // ย่อขนาดภาพผ่าน Canvas เพื่อให้ส่งเข้า Google Sheets ได้ลื่นไหลไม่ติดลิมิตตัวอักษร
      const img = new Image();
      img.onload = function () {
        const canvas = document.createElement("canvas");
        const maxSize = 320;
        let w = img.width, h = img.height;
        if (w > h && w > maxSize) { h *= maxSize / w; w = maxSize; }
        else if (h > maxSize) { w *= maxSize / h; h = maxSize; }
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        uploadedQrBase64 = canvas.toDataURL("image/jpeg", 0.85);
        updatePaymentQrDisplay(uploadedQrBase64);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(input.files[0]);
  }
}

function updatePaymentQrDisplay(imgSrc) {
  const qrImg = document.getElementById("payment-qr-img");
  if (qrImg && imgSrc) {
    qrImg.src = imgSrc;
    qrImg.style.display = "inline-block";
    if (qrImg.nextElementSibling) qrImg.nextElementSibling.style.display = "none";
  }
}

// เสริมการทำงานให้ saveAdminSettings และ applySettingsToUI รองรับ QR Code และเลขบัญชี
const _origSaveAdminSettings = saveAdminSettings;
saveAdminSettings = async function () {
  const bankInfo = document.getElementById("admin-bank-info-input")?.value.trim() || "";
  if (bankInfo && document.getElementById("bank-info-text")) {
    document.getElementById("bank-info-text").innerHTML = bankInfo.replace(/\|/g, "<br>");
  }

  const currentQr = uploadedQrBase64 || localStorage.getItem("pyrc_saved_qr") || "";
  if (currentQr) localStorage.setItem("pyrc_saved_qr", currentQr);

  // เรียกบันทึกค่าหลักและพ่วงข้อมูล QR + เลขบัญชีขึ้น Google Sheets
  const settingsObj = {
    status: document.getElementById("admin-reg-status")?.value || "OPEN",
    target: document.getElementById("admin-countdown-target")?.value || "",
    regDate: document.getElementById("admin-reg-date-input")?.value.trim() || "",
    announce: document.getElementById("admin-announcement-input")?.value.trim() || "",
    homeTitle: document.getElementById("admin-home-title-input")?.value.trim() || "",
    homeDesc: document.getElementById("admin-home-desc-input")?.value.trim() || "",
    bankInfo: bankInfo,
    qrPaymentImg: currentQr
  };

  applySettingsToUI(settingsObj);
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(settingsObj));

  if (GAS_WEB_APP_URL) {
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({ action: "saveSettings", settings: settingsObj })
      });
      alert("✅ บันทึกการตั้งค่าและอัปเดต QR Code รับเงินเรียบร้อยแล้ว!");
    } catch (err) {
      alert("⚠️ บันทึกในเครื่องแล้ว แต่ส่งขึ้น Google Sheets ไม่สำเร็จ: " + err.message);
    }
  } else {
    alert("✅ บันทึกการตั้งค่าเรียบร้อยแล้ว!");
  }
};

const _origApplySettingsToUI = applySettingsToUI;
applySettingsToUI = function (data) {
  _origApplySettingsToUI(data);
  if (!data) return;
  if (data.bankInfo) {
    if (document.getElementById("admin-bank-info-input")) document.getElementById("admin-bank-info-input").value = data.bankInfo;
    if (document.getElementById("bank-info-text")) document.getElementById("bank-info-text").innerHTML = data.bankInfo.replace(/\|/g, "<br>");
  }
  if (data.qrPaymentImg) {
    updatePaymentQrDisplay(data.qrPaymentImg);
  }
};

// =========================================================
// ระบบโหมดแก้ไขสด (ADMIN LIVE EDIT MODE) + จัดการสปอนเซอร์ + ฟอนต์/ขนาด
// =========================================================

let SPONSORS_DATA = {
  "premium-gold": [],
  "premium": [],
  "gold": [],
  "silver": []
};

// 1. เปิดใช้งานโหมดแก้ไขสดเมื่อแอดมินล็อกอิน
function enableAdminLiveMode() {
  document.body.classList.add("is-admin-mode");
  const bar = document.getElementById("admin-floating-bar");
  if (bar) bar.classList.remove("hidden");

  // กำหนดจุดข้อความที่แอดมินคลิกพิมพ์แก้สดบนหน้าเว็บได้ทันที
  const editableSelectors = [
    "#home-about-title", "#home-about-desc",
    ".hero-main-title", ".hero-sub-title", ".hero-location-tag",
    ".about-info-card h3", ".highlight-date", ".highlight-venue", ".about-desc",
    "#bank-info-text", ".trophy-showcase h3", ".intl-banner h3", ".intl-banner p"
  ];

  editableSelectors.forEach((sel, i) => {
    document.querySelectorAll(sel).forEach((el, j) => {
      el.setAttribute("contenteditable", "true");
      el.setAttribute("data-editable", `edit_${i}_${j}`);
    });
  });

  injectAdminInlineButtons();
  renderAllSponsors();
}

// 2. ปิดโหมดแก้ไขสด (ซ่อนปุ่มลบ/แก้ไขทั้งหมด กลับเป็นหน้าเว็บปกติ)
function disableAdminLiveMode() {
  document.body.classList.remove("is-admin-mode");
  const bar = document.getElementById("admin-floating-bar");
  if (bar) bar.classList.add("hidden");

  document.querySelectorAll("[data-editable]").forEach(el => {
    el.removeAttribute("contenteditable");
  });

  renderAllSponsors();
}

// 3. แทรกปุ่มอัปโหลดเปลี่ยนรูปภาพและปุ่มเพิ่มสปอนเซอร์ตามจุดต่างๆ (โชว์เฉพาะตอนอยู่ในโหมดแอดมิน)
function injectAdminInlineButtons() {
  if (document.getElementById("admin-injected-flag")) return;
  const flag = document.createElement("span");
  flag.id = "admin-injected-flag";
  flag.style.display = "none";
  document.body.appendChild(flag);

  // ปุ่มเปลี่ยนโลโก้ PYRC 2027 หน้าแรก
  const heroBox = document.querySelector(".hero-emblem-box");
  if (heroBox) {
    heroBox.insertAdjacentHTML("beforeend", `
      <label class="admin-only-ctrl btn-change-img-overlay" style="position:absolute; bottom:-10px; left:65px;">
        เปลี่ยนโลโก้งาน <input type="file" accept="image/*" hidden onchange="uploadAndReplaceImage(this, '.hero-logo-img', 'Logos', 'logo_pyrc')">
      </label>
    `);
  }

  // ปุ่มเปลี่ยนโลโก้มหาวิทยาลัยพายัพ หน้า About
  const payapBox = document.querySelector(".about-venue-logo");
  if (payapBox) {
    payapBox.insertAdjacentHTML("beforeend", `
      <br><label class="admin-only-ctrl btn-change-img-overlay">
        📷 เปลี่ยนโลโก้สถานที่ <input type="file" accept="image/*" hidden onchange="uploadAndReplaceImage(this, '.about-venue-logo img', 'Logos', 'logo_payap')">
      </label>
    `);
  }

  // ปุ่มเปลี่ยน QR Code รับเงิน หน้า Register
  const qrBox = document.querySelector(".qr-payment-card");
  if (qrBox) {
    qrBox.insertAdjacentHTML("beforeend", `
      <br><label class="admin-only-ctrl btn-change-img-overlay">
        💳 เปลี่ยน QR รับเงิน <input type="file" accept="image/*" hidden onchange="uploadAndReplaceImage(this, '#payment-qr-img', 'QRCodes', 'qr_payment')">
      </label>
    `);
  }

  // กล่องเพิ่มสปอนเซอร์ในหน้า About
  const sponsorWrap = document.querySelector(".sponsors-wrapper");
  if (sponsorWrap) {
    sponsorWrap.insertAdjacentHTML("afterbegin", `
      <div class="admin-only-ctrl glass-card" style="margin-bottom:25px; justify-content:center; flex-wrap:wrap; gap:10px; border-color:#39C6F4;">
        <strong>➕ เพิ่มสปอนเซอร์ใหม่:</strong>
        <select id="new-sponsor-tier" style="width:auto;">
          <option value="premium-gold">PREMIUM GOLD (ใหญ่สุด)</option>
          <option value="premium">PREMIUM (ใหญ่)</option>
          <option value="gold">GOLD (กลาง)</option>
          <option value="silver">SILVER (เล็ก)</option>
        </select>
        <input type="text" id="new-sponsor-name" placeholder="ชื่อบริษัท/ผู้สนับสนุน" style="width:200px;">
        <label class="btn-outline-sm" style="cursor:pointer;">
          📤 เลือกโลโก้ & เพิ่มทันที <input type="file" accept="image/*" hidden onchange="addNewSponsor(this)">
        </label>
      </div>
    `);
  }
}

// 4. ฟังก์ชันอัปโหลดรูปภาพเข้า Google Drive แยกโฟลเดอร์ และเปลี่ยนภาพบนเว็บทันที
async function uploadAndReplaceImage(input, imgSelector, folderName, fileName) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const imgEl = document.querySelector(imgSelector);

  // แสดงพรีวิวทันที
  const reader = new FileReader();
  reader.onload = async (e) => {
    const dataUrl = e.target.result;
    if (imgEl) {
      imgEl.src = dataUrl;
      imgEl.style.display = "inline-block";
      if (imgEl.nextElementSibling) imgEl.nextElementSibling.style.display = "none";
    }

    // ส่งขึ้น Google Drive ผ่าน Apps Script
    if (GAS_WEB_APP_URL) {
      try {
        const base64 = dataUrl.split(",")[1];
        const res = await fetch(GAS_WEB_APP_URL, {
          method: "POST",
          body: JSON.stringify({
            action: "uploadAsset",
            folderName: folderName,
            fileName: fileName,
            mimeType: file.type,
            base64: base64
          })
        });
        const result = await res.json();
        if (result.status === "success" && result.url) {
          if (imgEl) imgEl.src = result.url;
          saveAllLiveChanges(true); // บันทึกลิงก์รูปใหม่ลง Google Sheets อัตโนมัติ
          alert("✅ อัปโหลดรูปภาพเข้า Google Drive เรียบร้อยแล้ว!");
        }
      } catch (err) {
        alert("⚠️ อัปโหลดรูปเข้า Drive ไม่สำเร็จ: " + err.message);
      }
    }
  };
  reader.readAsDataURL(file);
}

// 5. ระบบจัดการสปอนเซอร์ 4 ระดับ (เรียงตามระดับ + ขึ้นข้อความเมื่อว่าง)
async function addNewSponsor(input) {
  if (!input.files || !input.files[0]) return;
  const tier = document.getElementById("new-sponsor-tier").value;
  const name = document.getElementById("new-sponsor-name").value.trim() || "Sponsor";
  const file = input.files[0];

  const reader = new FileReader();
  reader.onload = async (e) => {
    const dataUrl = e.target.result;
    let finalUrl = dataUrl;

    if (GAS_WEB_APP_URL) {
      try {
        const res = await fetch(GAS_WEB_APP_URL, {
          method: "POST",
          body: JSON.stringify({
            action: "uploadAsset",
            folderName: "Sponsors_" + tier,
            fileName: name,
            mimeType: file.type,
            base64: dataUrl.split(",")[1]
          })
        });
        const result = await res.json();
        if (result.status === "success" && result.url) finalUrl = result.url;
      } catch (err) {
        console.error("Upload sponsor error:", err);
      }
    }

    SPONSORS_DATA[tier].push({ name, url: finalUrl });
    document.getElementById("new-sponsor-name").value = "";
    input.value = "";
    renderAllSponsors();
    saveAllLiveChanges(true);
    alert("✅ เพิ่มสปอนเซอร์เรียบร้อยแล้ว!");
  };
  reader.readAsDataURL(file);
}

function removeSponsor(tier, index) {
  if (!confirm("ต้องการลบโลโก้สปอนเซอร์นี้ใช่หรือไม่?")) return;
  SPONSORS_DATA[tier].splice(index, 1);
  renderAllSponsors();
  saveAllLiveChanges(true);
}

function renderAllSponsors() {
  const tiers = ["premium-gold", "premium", "gold", "silver"];
  tiers.forEach(tier => {
    const grid = document.getElementById("sponsor-" + tier);
    if (!grid) return;
    const list = SPONSORS_DATA[tier] || [];

    if (list.length === 0) {
      grid.innerHTML = `<p class="sponsor-empty-text">ไม่มีรายการสปอนเซอร์</p>`;
    } else {
      grid.innerHTML = list.map((sp, idx) => `
        <div class="sponsor-item-wrap">
          <button class="admin-only-ctrl btn-del-sponsor" onclick="removeSponsor('${tier}', ${idx})" title="ลบสปอนเซอร์">✕</button>
          <div class="sponsor-circle" title="${sp.name}">
            <img src="${sp.url}" alt="${sp.name}">
          </div>
        </div>
      `).join("");
    }
  });
}

// 6. ระบบเปลี่ยนฟอนต์และปรับขนาดตัวอักษรทั้งเว็บ
function changeSiteFont(fontVal) {
  document.documentElement.style.setProperty("--site-font", fontVal);
}

function changeSiteScale(percentVal) {
  document.documentElement.style.fontSize = percentVal + "%";
  const label = document.getElementById("admin-scale-val");
  if (label) label.textContent = percentVal + "%";
}

// 7. บันทึกข้อความที่แก้สด ฟอนต์ ขนาด รูปภาพ และสปอนเซอร์ทั้งหมดขึ้น Google Sheets
async function saveAllLiveChanges(silent = false) {
  const liveTexts = {};
  document.querySelectorAll("[data-editable]").forEach(el => {
    liveTexts[el.getAttribute("data-editable")] = el.innerHTML;
  });

  const liveImages = {
    heroLogo: document.querySelector(".hero-logo-img")?.src || "",
    payapLogo: document.querySelector(".about-venue-logo img")?.src || "",
    qrPayment: document.querySelector("#payment-qr-img")?.src || ""
  };

  const fontVal = document.getElementById("admin-font-select")?.value || "'Kanit', sans-serif";
  const scaleVal = document.getElementById("admin-scale-range")?.value || "100";

  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};

  const mergedSettings = {
    ...baseSettings,
    liveTexts: JSON.stringify(liveTexts),
    liveImages: JSON.stringify(liveImages),
    sponsors: JSON.stringify(SPONSORS_DATA),
    siteFont: fontVal,
    siteScale: scaleVal
  };

  localStorage.setItem("pyrc_admin_settings", JSON.stringify(mergedSettings));

  if (GAS_WEB_APP_URL) {
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({ action: "saveSettings", settings: mergedSettings })
      });
      if (!silent) alert("✅ บันทึกการแก้ไขสด ฟอนต์ ขนาด และสปอนเซอร์ขึ้นระบบออนไลน์เรียบร้อยแล้ว!");
    } catch (err) {
      if (!silent) alert("⚠️ บันทึกในเครื่องแล้ว แต่ส่งขึ้น Google Sheets ไม่สำเร็จ: " + err.message);
    }
  } else if (!silent) {
    alert("✅ บันทึกการแก้ไขในเครื่องนี้เรียบร้อยแล้ว!");
  }
}

// 8. เชื่อมต่อเข้ากับระบบล็อกอินและการโหลดค่าเริ่มต้นของเว็บ
const _prevApplySettings = applySettingsToUI;
applySettingsToUI = function (data) {
  _prevApplySettings(data);
  if (!data) return;

  if (data.siteFont) {
    changeSiteFont(data.siteFont);
    const sel = document.getElementById("admin-font-select");
    if (sel) sel.value = data.siteFont;
  }

  if (data.siteScale) {
    changeSiteScale(data.siteScale);
    const rng = document.getElementById("admin-scale-range");
    if (rng) rng.value = data.siteScale;
  }

  if (data.liveTexts) {
    try {
      const texts = typeof data.liveTexts === "string" ? JSON.parse(data.liveTexts) : data.liveTexts;
      const editableSelectors = [
        "#home-about-title", "#home-about-desc",
        ".hero-main-title", ".hero-sub-title", ".hero-location-tag",
        ".about-info-card h3", ".highlight-date", ".highlight-venue", ".about-desc",
        "#bank-info-text", ".trophy-showcase h3", ".intl-banner h3", ".intl-banner p"
      ];
      editableSelectors.forEach((sel, i) => {
        document.querySelectorAll(sel).forEach((el, j) => {
          const key = `edit_${i}_${j}`;
          if (texts[key] !== undefined) el.innerHTML = texts[key];
        });
      });
    } catch (e) { console.error(e); }
  }

  if (data.liveImages) {
    try {
      const imgs = typeof data.liveImages === "string" ? JSON.parse(data.liveImages) : data.liveImages;
      if (imgs.heroLogo && !imgs.heroLogo.endsWith("index.html")) {
        const el = document.querySelector(".hero-logo-img");
        if (el) { el.src = imgs.heroLogo; el.style.display = "inline-block"; }
      }
      if (imgs.payapLogo && !imgs.payapLogo.endsWith("index.html")) {
        const el = document.querySelector(".about-venue-logo img");
        if (el) {
          el.src = imgs.payapLogo; el.style.display = "inline-block";
          if (el.nextElementSibling) el.nextElementSibling.style.display = "none";
        }
      }
      if (imgs.qrPayment && !imgs.qrPayment.endsWith("index.html")) {
        const el = document.querySelector("#payment-qr-img");
        if (el) {
          el.src = imgs.qrPayment; el.style.display = "inline-block";
          if (el.nextElementSibling) el.nextElementSibling.style.display = "none";
        }
      }
    } catch (e) { console.error(e); }
  }

  if (data.sponsors) {
    try {
      SPONSORS_DATA = typeof data.sponsors === "string" ? JSON.parse(data.sponsors) : data.sponsors;
    } catch (e) { console.error(e); }
  }
  renderAllSponsors();
};

// เปิดโหมดแก้ไขสดอัตโนมัติเมื่อล็อกอินสำเร็จหรือเคยล็อกอินค้างไว้
document.addEventListener("DOMContentLoaded", () => {
  renderAllSponsors();
  if (localStorage.getItem("pyrc_admin_logged_in") === "true") {
    enableAdminLiveMode();
  }
});

const _prevHandleAdminLogin = handleAdminLogin;
handleAdminLogin = async function (e) {
  await _prevHandleAdminLogin(e);
  if (localStorage.getItem("pyrc_admin_logged_in") === "true") {
    enableAdminLiveMode();
  }
};

const _prevHandleAdminLogout = handleAdminLogout;
handleAdminLogout = function () {
  disableAdminLiveMode();
  _prevHandleAdminLogout();
};

// =========================================================
// อัปเกรดระบบสปอนเซอร์ (+ / -) & จัดการผู้เข้าแข่งขันบนหน้าเว็บ
// =========================================================
let allRegistrationsList = [];

// ซ่อนกล่องเพิ่มสปอนเซอร์แบบเดิม (เปลี่ยนมาใช้ปุ่ม + ใต้แต่ละระดับแทน)
const _origInjectAdmin = injectAdminInlineButtons;
injectAdminInlineButtons = function () {
  _origInjectAdmin();
  const oldBox = document.querySelector(".sponsors-wrapper > .admin-only-ctrl");
  if (oldBox) oldBox.remove();
};

// แสดงผลสปอนเซอร์แต่ละระดับ (ไม่มีขึ้นข้อความ + ปุ่ม + ด้านล่าง / มีขึ้นปุ่ม - ข้างโลโก้)
renderAllSponsors = function () {
  const tiers = [
    { key: "premium-gold", label: "PREMIUM GOLD" },
    { key: "premium", label: "PREMIUM" },
    { key: "gold", label: "GOLD" },
    { key: "silver", label: "SILVER" }
  ];

  tiers.forEach(t => {
    const grid = document.getElementById("sponsor-" + t.key);
    if (!grid) return;
    const list = SPONSORS_DATA[t.key] || [];

    let html = "";
    if (list.length === 0) {
      html = `
        <div class="sponsor-tier-box">
          <p class="sponsor-empty-text">ยังไม่มีผู้สนับสนุน</p>
          <label class="admin-only-ctrl btn-add-sponsor-circle" title="เพิ่มสปอนเซอร์ในระดับ ${t.label}">
            + <input type="file" accept="image/*" hidden onchange="addSponsorDirect(this, '${t.key}')">
          </label>
        </div>
      `;
    } else {
      const itemsHtml = list.map((sp, idx) => `
        <div class="sponsor-item-wrap">
          <button class="admin-only-ctrl btn-del-sponsor" onclick="removeSponsor('${t.key}', ${idx})" title="ลบสปอนเซอร์นี้">-</button>
          <div class="sponsor-circle" title="${sp.name}">
            <img src="${sp.url}" alt="${sp.name}">
          </div>
        </div>
      `).join("");

      html = `
        <div class="sponsor-tier-box">
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:20px; align-items:center;">
            ${itemsHtml}
            <label class="admin-only-ctrl btn-add-sponsor-circle" title="เพิ่มสปอนเซอร์ในระดับ ${t.label}">
              + <input type="file" accept="image/*" hidden onchange="addSponsorDirect(this, '${t.key}')">
            </label>
          </div>
        </div>
      `;
    }
    grid.innerHTML = html;
  });
};

// กดปุ่ม + เลือกรูปโลโก้สปอนเซอร์แล้วอัปโหลดเข้า Google Drive ทันที
async function addSponsorDirect(input, tier) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const name = file.name.replace(/\.[^/.]+$/, "");

  const reader = new FileReader();
  reader.onload = async (e) => {
    const dataUrl = e.target.result;
    let finalUrl = dataUrl;

    if (GAS_WEB_APP_URL) {
      try {
        const res = await fetch(GAS_WEB_APP_URL, {
          method: "POST",
          body: JSON.stringify({
            action: "uploadAsset",
            folderName: "Sponsors_" + tier,
            fileName: name,
            mimeType: file.type,
            base64: dataUrl.split(",")[1]
          })
        });
        const result = await res.json();
        if (result.status === "success" && result.url) finalUrl = result.url;
      } catch (err) {
        console.error("Upload sponsor error:", err);
      }
    }

    if (!SPONSORS_DATA[tier]) SPONSORS_DATA[tier] = [];
    SPONSORS_DATA[tier].push({ name, url: finalUrl });
    input.value = "";
    renderAllSponsors();
    saveAllLiveChanges(true);
    alert("✅ เพิ่มโลโก้สปอนเซอร์เรียบร้อยแล้ว!");
  };
  reader.readAsDataURL(file);
}

// =========================================================
// ท่อนที่ 2: ระบบจัดการผู้เข้าแข่งขัน (คลิกชื่อทีมแก้ไข / เพิ่ม / ลบ บนหน้าเว็บ)
// =========================================================

// อัปเกรดการโหลดข้อมูลจาก Google Sheets ให้ดึงรายการผู้สมัครทั้งหมดมาให้แอดมินด้วย
const _prevLoadSavedSettings = loadSavedAdminSettings;
loadSavedAdminSettings = async function () {
  const raw = localStorage.getItem("pyrc_admin_settings");
  if (raw) applySettingsToUI(JSON.parse(raw));

  if (GAS_WEB_APP_URL) {
    try {
      const res = await fetch(GAS_WEB_APP_URL);
      const result = await res.json();
      if (result.status === "success") {
        if (result.settings && Object.keys(result.settings).length > 0) {
          applySettingsToUI(result.settings);
          localStorage.setItem("pyrc_admin_settings", JSON.stringify(result.settings));
        }
        applicantsList = result.applicants || [];
        allRegistrationsList = result.allRegistrations || [];
        filterApplicants();
      }
    } catch (e) {
      console.error("Sync Google Sheets failed:", e);
    }
  }
};

// แสดงตารางรายชื่อ (คนทั่วไปเห็นเฉพาะทีมที่ "ยืนยันแล้ว" / แอดมินเห็นทั้งหมด + คลิกแก้ไข + ลบได้)
renderApplicantsTable = function (data) {
  const tbody = document.getElementById("applicants-table-body");
  if (!tbody) return;

  const isAdmin = document.body.classList.contains("is-admin-mode");
  const listToShow = isAdmin ? allRegistrationsList : data;

  if (!listToShow || listToShow.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">ยังไม่มีรายชื่อผู้สมัคร</td></tr>';
    return;
  }

  tbody.innerHTML = listToShow.map((item, i) => {
    if (isAdmin) {
      const membersStr = item.member2 ? `${item.member1}, ${item.member2}` : item.member1;
      const pillClass = item.status === "ยืนยันแล้ว" ? "approved" : (item.status === "สลิปไม่ถูกต้อง" ? "rejected" : "pending");
      return `
        <tr>
          <td>${i + 1}</td>
          <td>${item.category} (${item.division})</td>
          <td>
            <strong class="clickable-team-name" onclick="openEditApplicantModal(${item.rowIndex})" title="คลิกเพื่อดูและแก้ไขข้อมูลทีมนี้">${item.teamName}</strong>
            <span class="status-pill ${pillClass}">${item.status}</span>
          </td>
          <td>${membersStr}</td>
          <td>${item.coachName}</td>
          <td>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span>${item.institution}</span>
              <button class="btn-danger-sm" style="padding:3px 8px; font-size:0.75rem;" onclick="quickDeleteApplicant(${item.rowIndex}, '${item.teamName.replace(/'/g, "")}')" title="ลบทีมนี้">🗑️</button>
            </div>
          </td>
        </tr>
      `;
    } else {
      return `
        <tr>
          <td>${i + 1}</td>
          <td>${item.category}</td>
          <td><strong>${item.team}</strong></td>
          <td>${item.members}</td>
          <td>${item.coach}</td>
          <td>${item.school}</td>
        </tr>
      `;
    }
  }).join("");
};

// ปรับตัวกรองให้รองรับทั้งโหมดปกติและโหมดแอดมิน
filterApplicants = function () {
  const cat = document.getElementById("applicant-category-filter").value;
  const kw = document.getElementById("applicant-search-input").value.toLowerCase();
  const isAdmin = document.body.classList.contains("is-admin-mode");

  if (isAdmin) {
    const filteredAdmin = allRegistrationsList.filter(item =>
      (cat === "ALL" || item.category.includes(cat)) &&
      (item.teamName.toLowerCase().includes(kw) || item.institution.toLowerCase().includes(kw) || item.coachName.toLowerCase().includes(kw))
    );
    const temp = allRegistrationsList;
    allRegistrationsList = filteredAdmin;
    renderApplicantsTable(filteredAdmin);
    allRegistrationsList = temp;
  } else {
    const filtered = applicantsList.filter(item =>
      (cat === "ALL" || item.category.includes(cat)) &&
      (item.team.toLowerCase().includes(kw) || item.school.toLowerCase().includes(kw) || item.coach.toLowerCase().includes(kw))
    );
    renderApplicantsTable(filtered);
  }
};

// เปิดหน้าต่างดู/แก้ไขข้อมูลทีม หรือเพิ่มทีมใหม่
function openEditApplicantModal(rowIndex) {
  const isNew = rowIndex === null;
  document.getElementById("edit-app-modal-title").textContent = isNew ? "➕ เพิ่มผู้เข้าแข่งขันใหม่" : "📋 ดูและแก้ไขข้อมูลผู้เข้าแข่งขัน";
  document.getElementById("btn-delete-applicant-modal").style.display = isNew ? "none" : "inline-block";

  if (isNew) {
    document.getElementById("edit-app-rowIndex").value = "";
    document.getElementById("edit-app-status").value = "ยืนยันแล้ว";
    document.getElementById("edit-app-teamName").value = "";
    document.getElementById("edit-app-category").value = "";
    document.getElementById("edit-app-division").value = "";
    document.getElementById("edit-app-coachName").value = "";
    document.getElementById("edit-app-institution").value = "";
    document.getElementById("edit-app-coachPhone").value = "";
    document.getElementById("edit-app-coachEmail").value = "";
    document.getElementById("edit-app-member1").value = "";
    document.getElementById("edit-app-member2").value = "";
    document.getElementById("edit-app-slipUrl").value = "-";
    document.getElementById("edit-app-slipLink").style.display = "none";
    document.getElementById("edit-app-taxInfo").value = "-";
    document.getElementById("edit-app-note").value = "เพิ่มโดยแอดมิน";
  } else {
    const item = allRegistrationsList.find(x => x.rowIndex === rowIndex);
    if (!item) return;
    document.getElementById("edit-app-rowIndex").value = item.rowIndex;
    document.getElementById("edit-app-status").value = item.status;
    document.getElementById("edit-app-teamName").value = item.teamName;
    document.getElementById("edit-app-category").value = item.category;
    document.getElementById("edit-app-division").value = item.division;
    document.getElementById("edit-app-coachName").value = item.coachName;
    document.getElementById("edit-app-institution").value = item.institution;
    document.getElementById("edit-app-coachPhone").value = item.coachPhone;
    document.getElementById("edit-app-coachEmail").value = item.coachEmail;
    document.getElementById("edit-app-member1").value = item.member1;
    document.getElementById("edit-app-member2").value = item.member2;
    document.getElementById("edit-app-slipUrl").value = item.slipUrl;
    const slipLink = document.getElementById("edit-app-slipLink");
    if (item.slipUrl && item.slipUrl.startsWith("http")) {
      slipLink.href = item.slipUrl;
      slipLink.style.display = "inline";
    } else {
      slipLink.style.display = "none";
    }
    document.getElementById("edit-app-taxInfo").value = item.taxInfo;
    document.getElementById("edit-app-note").value = item.note;
  }

  openModal("edit-applicant-modal");
}

// บันทึกการแก้ไข หรือเพิ่มทีมใหม่เข้า Google Sheets (และแยกแท็บตามรุ่นอัตโนมัติ)
async function saveEditedApplicant(e) {
  e.preventDefault();
  if (!GAS_WEB_APP_URL) return alert("⚠️ ยังไม่ได้เชื่อมต่อ Google Apps Script");

  const rowIndex = document.getElementById("edit-app-rowIndex").value;
  const isNew = !rowIndex;

  const payload = {
    action: isNew ? "register" : "updateRegistration",
    rowIndex: rowIndex,
    status: document.getElementById("edit-app-status").value,
    teamName: document.getElementById("edit-app-teamName").value.trim(),
    category: document.getElementById("edit-app-category").value.trim(),
    division: document.getElementById("edit-app-division").value.trim(),
    coachName: document.getElementById("edit-app-coachName").value.trim(),
    institution: document.getElementById("edit-app-institution").value.trim(),
    coachPhone: document.getElementById("edit-app-coachPhone").value.trim(),
    coachEmail: document.getElementById("edit-app-coachEmail").value.trim(),
    coachShirt: "-",
    member1: document.getElementById("edit-app-member1").value.trim(),
    member2: document.getElementById("edit-app-member2").value.trim(),
    slipUrl: document.getElementById("edit-app-slipUrl").value.trim() || "-",
    needReceipt: document.getElementById("edit-app-taxInfo").value.trim() !== "-" ? "ต้องการ" : "ไม่ต้องการ",
    taxInfo: document.getElementById("edit-app-taxInfo").value.trim() || "-",
    note: document.getElementById("edit-app-note").value.trim() || "-"
  };

  try {
    const res = await fetch(GAS_WEB_APP_URL, {
      method: "POST",
      body: JSON.stringify(payload)
    });
    const result = await res.json();
    if (result.status === "success") {
      closeModal("edit-applicant-modal");
      alert(isNew ? "✅ เพิ่มผู้เข้าแข่งขันและแยกแท็บตามรุ่นเรียบร้อยแล้ว!" : "✅ บันทึกการแก้ไขข้อมูลเรียบร้อยแล้ว!");
      await loadSavedAdminSettings();
    } else {
      alert("❌ เกิดข้อผิดพลาด: " + result.message);
    }
  } catch (err) {
    alert("⚠️ เชื่อมต่อ Google Sheets ไม่สำเร็จ: " + err.message);
  }
}

// ลบผู้สมัครจากปุ่มในหน้าต่างแก้ไข หรือปุ่มถังขยะในตาราง
async function deleteCurrentApplicant() {
  const rowIndex = document.getElementById("edit-app-rowIndex").value;
  const teamName = document.getElementById("edit-app-teamName").value;
  await quickDeleteApplicant(rowIndex, teamName);
  closeModal("edit-applicant-modal");
}

async function quickDeleteApplicant(rowIndex, teamName) {
  if (!confirm(`⚠️ ยืนยันการลบทีม "${teamName}" ออกจากระบบใช่หรือไม่? (ข้อมูลจะถูกลบออกจาก Google Sheets ทันที)`)) return;
  try {
    const res = await fetch(GAS_WEB_APP_URL, {
      method: "POST",
      body: JSON.stringify({ action: "deleteRegistration", rowIndex })
    });
    const result = await res.json();
    if (result.status === "success") {
      alert(`🗑️ ลบทีม "${teamName}" เรียบร้อยแล้ว`);
      await loadSavedAdminSettings();
    }
  } catch (err) {
    alert("⚠️ ลบข้อมูลไม่สำเร็จ: " + err.message);
  }
}

// อัปเดตตารางทันทีเมื่อสลับเข้า-ออกโหมดแอดมิน


// =========================================================
// แก้ไข 3 จุด: 1) แปลงเวลา Target ให้ตรงช่อง datetime-local ไม่รีเซ็ตกลับค่าเดิม
// 2) รองรับรูปภาพทุกนามสกุล (PNG/JPG/WEBP/GIF/SVG) + รักษาพื้นใส
// 3) แก้ไขปุ่มเปลี่ยนโลโก้มหาวิทยาลัยพายัพให้แสดงผลและซิงก์ 100%
// =========================================================

// 1. ฟังก์ชันแปลงรูปแบบวันที่ให้ช่อง datetime-local อ่านออกเสมอ (ป้องกันเวลารีเซ็ต)
function formatForDateTimeLocal(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) {
    return String(dateStr).slice(0, 16);
  }
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// 2. อัปเกรดระบบย่อรูปภาพอัจฉริยะ (รองรับ PNG พื้นใส, JPG, WEBP, GIF, SVG)
function prepareImageForUpload(file) {
  return new Promise((resolve, reject) => {
    const isPngOrWebp = file.type === "image/png" || file.type === "image/webp";
    const isSvgOrGif = file.type === "image/svg+xml" || file.type === "image/gif";

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์รูปภาพได้"));
    reader.onload = (e) => {
      // ถ้าเป็น SVG หรือ GIF ส่งไฟล์ต้นฉบับได้เลย
      if (isSvgOrGif) {
        resolve({ dataUrl: e.target.result, mimeType: file.type });
        return;
      }

      const img = new Image();
      img.onload = () => {
        const maxDim = 900; // จำกัดความกว้าง/สูงสูงสุด 900px เพื่อให้อัปโหลดไวและคมชัด
        let w = img.width, h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
          else { w = Math.round(w * (maxDim / h)); h = maxDim; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        // ถ้ารูปเดิมเป็น PNG/WEBP ให้คงนามสกุล image/png เพื่อรักษาพื้นหลังโปร่งใส
        const outMime = isPngOrWebp ? "image/png" : "image/jpeg";
        const outDataUrl = canvas.toDataURL(outMime, 0.9);
        resolve({ dataUrl: outDataUrl, mimeType: outMime });
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// 3. เขียนทับฟังก์ชันอัปโหลดรูปภาพ (แก้ปัญหาโลโก้มหาวิทยาลัยพายัพและรองรับทุกสกุลไฟล์)
uploadAndReplaceImage = async function (input, imgSelector, folderName, fileName) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];

  try {
    const { dataUrl, mimeType } = await prepareImageForUpload(file);
    const imgEl = document.querySelector(imgSelector);

    // แสดงรูปใหม่ทันทีและซ่อนกล่องข้อความสำรอง (เช่น กล่อง PAYAP UNIVERSITY)
    if (imgEl) {
      imgEl.src = dataUrl;
      imgEl.style.display = "inline-block";
      imgEl.removeAttribute("onerror");
      const fallback = imgEl.parentElement.querySelector(".payap-fallback, .qr-fallback, .pyrc-badge-fallback, .logo-fallback");
      if (fallback) fallback.style.display = "none";
    }

    if (GAS_WEB_APP_URL) {
      const res = await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "uploadAsset",
          folderName: folderName,
          fileName: fileName,
          mimeType: mimeType,
          base64: dataUrl.split(",")[1]
        })
      });
      const result = await res.json();
      if (result.status === "success" && result.url) {
        if (imgEl) imgEl.src = result.url;
        await saveAllLiveChanges(true);
        alert("✅ อัปโหลดและเปลี่ยนรูปภาพเรียบร้อยแล้ว!");
      }
    }
  } catch (err) {
    alert("⚠️ อัปโหลดรูปภาพไม่สำเร็จ: " + err.message);
  }
  input.value = "";
};

// 4. เขียนทับฟังก์ชันเพิ่มสปอนเซอร์ให้รองรับทุกสกุลไฟล์และรักษาพื้นหลังโปร่งใส
addSponsorDirect = async function (input, tier) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const name = file.name.replace(/\.[^/.]+$/, "");

  try {
    const { dataUrl, mimeType } = await prepareImageForUpload(file);
    let finalUrl = dataUrl;

    if (GAS_WEB_APP_URL) {
      const res = await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "uploadAsset",
          folderName: "Sponsors_" + tier,
          fileName: name,
          mimeType: mimeType,
          base64: dataUrl.split(",")[1]
        })
      });
      const result = await res.json();
      if (result.status === "success" && result.url) finalUrl = result.url;
    }

    if (!SPONSORS_DATA[tier]) SPONSORS_DATA[tier] = [];
    SPONSORS_DATA[tier].push({ name, url: finalUrl });
    renderAllSponsors();
    await saveAllLiveChanges(true);
    alert("✅ เพิ่มโลโก้สปอนเซอร์เรียบร้อยแล้ว!");
  } catch (err) {
    alert("⚠️ เพิ่มสปอนเซอร์ไม่สำเร็จ: " + err.message);
  }
  input.value = "";
};

// 5. ป้องกันเวลานับถอยหลังรีเซ็ตกลับค่าเริ่มต้นเมื่อเปิดจากเครื่องใหม่หรือกดบันทึกส่วนอื่น
const _fixedApplySettings = applySettingsToUI;
applySettingsToUI = function (data) {
  if (!data) return;
  // แปลงวันที่จาก Google Sheets ให้เป็นรูปแบบ YYYY-MM-DDTHH:mm ก่อนใส่ลงช่อง input
  if (data.target) {
    const formattedTarget = formatForDateTimeLocal(data.target);
    data.target = formattedTarget;
    const targetInput = document.getElementById("admin-countdown-target");
    if (targetInput && formattedTarget) {
      targetInput.value = formattedTarget;
    }
  }
  _fixedApplySettings(data);

  // บังคับแสดงโลโก้มหาวิทยาลัยพายัพและซ่อนกรอบข้อความสำรองหากมีรูปในระบบแล้ว
  if (data.liveImages) {
    try {
      const imgs = typeof data.liveImages === "string" ? JSON.parse(data.liveImages) : data.liveImages;
      if (imgs.payapLogo && imgs.payapLogo.startsWith("http")) {
        const payapImg = document.querySelector(".about-venue-logo img");
        if (payapImg) {
          payapImg.src = imgs.payapLogo;
          payapImg.style.display = "inline-block";
          const fb = payapImg.parentElement.querySelector(".payap-fallback");
          if (fb) fb.style.display = "none";
        }
      }
    } catch (e) { console.error(e); }
  }
};

// ป้องกัน saveAllLiveChanges เผลอส่งค่าเวลาว่างไปทับเวลาเดิมใน Google Sheets
const _fixedSaveAllLive = saveAllLiveChanges;
saveAllLiveChanges = async function (silent = false) {
  const targetInput = document.getElementById("admin-countdown-target");
  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};

  if (targetInput && !targetInput.value && baseSettings.target) {
    targetInput.value = formatForDateTimeLocal(baseSettings.target);
  }
  await _fixedSaveAllLive(silent);
};


// =========================================================
// แก้ไขลิงก์รูปภาพ Google Drive & โหลดรายชื่อผู้สมัครให้แอดมินสมบูรณ์ 100%
// =========================================================
function getValidDriveImgUrl(url) {
  if (!url) return "";
  if (url.startsWith("data:image")) return url;
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    const host = "drive" + "." + "google" + "." + "com";
    return "https://" + host + "/thumbnail?id=" + match[1] + "&sz=w1000";
  }
  return url;
}


// แปลงลิงก์รูปภาพทั้งหมดตอนดึงข้อมูลจาก Google Sheets
const _finalApplySettings = applySettingsToUI;
applySettingsToUI = function (data) {
  if (!data) return;

  if (data.sponsors) {
    try {
      const parsedSp = typeof data.sponsors === "string" ? JSON.parse(data.sponsors) : data.sponsors;
      ["premium-gold", "premium", "gold", "silver"].forEach(tier => {
        if (Array.isArray(parsedSp[tier])) {
          parsedSp[tier] = parsedSp[tier].map(sp => ({
            name: sp.name || "Sponsor",
            url: getValidDriveImgUrl(sp.url)
          }));
        }
      });
      data.sponsors = parsedSp;
    } catch (e) { console.error(e); }
  }

  if (data.liveImages) {
    try {
      const imgs = typeof data.liveImages === "string" ? JSON.parse(data.liveImages) : data.liveImages;
      if (imgs.heroLogo) imgs.heroLogo = getValidDriveImgUrl(imgs.heroLogo);
      if (imgs.payapLogo) imgs.payapLogo = getValidDriveImgUrl(imgs.payapLogo);
      if (imgs.qrPayment) imgs.qrPayment = getValidDriveImgUrl(imgs.qrPayment);
      data.liveImages = imgs;
    } catch (e) { console.error(e); }
  }

  _finalApplySettings(data);
};

// อัปเดตฟังก์ชันเพิ่มสปอนเซอร์ให้ใช้ลิงก์ที่ถูกต้องทันที
addSponsorDirect = async function (input, tier) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const name = file.name.replace(/\.[^/.]+$/, "");

  try {
    const { dataUrl, mimeType } = await prepareImageForUpload(file);
    let finalUrl = dataUrl;

    if (GAS_WEB_APP_URL) {
      const res = await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "uploadAsset",
          folderName: "Sponsors_" + tier,
          fileName: name,
          mimeType: mimeType,
          base64: dataUrl.split(",")[1]
        })
      });
      const result = await res.json();
      if (result.status === "success" && result.url) {
        finalUrl = getValidDriveImgUrl(result.url);
      }
    }

    if (!SPONSORS_DATA[tier]) SPONSORS_DATA[tier] = [];
    SPONSORS_DATA[tier].push({ name, url: finalUrl });
    renderAllSponsors();
    await saveAllLiveChanges(true);
    alert("✅ เพิ่มโลโก้สปอนเซอร์และบันทึกลงระบบเรียบร้อยแล้ว!");
  } catch (err) {
    alert("⚠️ เพิ่มสปอนเซอร์ไม่สำเร็จ: " + err.message);
  }
  input.value = "";
};

// บังคับอัปเดตตารางผู้เข้าแข่งขันทันทีที่เข้า-ออกโหมดแอดมิน
enableAdminLiveMode = function () {
  document.body.classList.add("is-admin-mode");
  const bar = document.getElementById("admin-floating-bar");
  if (bar) bar.classList.remove("hidden");

  const editableSelectors = [
    "#home-about-title", "#home-about-desc",
    ".hero-main-title", ".hero-sub-title", ".hero-location-tag",
    ".about-info-card h3", ".highlight-date", ".highlight-venue", ".about-desc",
    "#bank-info-text", ".trophy-showcase h3", ".intl-banner h3", ".intl-banner p"
  ];

  editableSelectors.forEach((sel, i) => {
    document.querySelectorAll(sel).forEach((el, j) => {
      el.setAttribute("contenteditable", "true");
      el.setAttribute("data-editable", `edit_${i}_${j}`);
    });
  });

  injectAdminInlineButtons();
  renderAllSponsors();
  filterApplicants();
};

disableAdminLiveMode = function () {
  document.body.classList.remove("is-admin-mode");
  const bar = document.getElementById("admin-floating-bar");
  if (bar) bar.classList.add("hidden");

  document.querySelectorAll("[data-editable]").forEach(el => {
    el.removeAttribute("contenteditable");
  });

  renderAllSponsors();
  filterApplicants();
};

// =========================================================
// ท่อนที่ 1: กำหนดจำนวนสมาชิกตามรายการแข่ง & ระบบตั้งรหัส Prefix โดยแอดมิน
// =========================================================

// กำหนดจำนวนผู้เข้าแข่งขันและรหัส Prefix เริ่มต้นของทั้ง 7 รายการ
const CATEGORY_RULES_CONFIG = {
  travel:        { prefix: "TRVL", min: 2, max: 2, label: "ประเภททีม ทีมละ 2 คน" },
  soccer:        { prefix: "SC2V", min: 2, max: 2, label: "ประเภททีม ทีมละ 2 คน" },
  sumo:          { prefix: "SUMO", min: 1, max: 1, label: "ประเภทเดี่ยว" },
  linetracing:   { prefix: "LINE", min: 1, max: 1, label: "ประเภทเดี่ยว" },
  ringmaster:    { prefix: "RING", min: 2, max: 2, label: "ประเภททีม ทีมละ 2 คน" },
  ros:           { prefix: "ROS",  min: 2, max: 4, label: "ประเภททีม ทีมละ 2-4 คน" },
  aiselfdriving: { prefix: "AIDC", min: 1, max: 1, label: "ประเภทเดี่ยว" }
};

let CUSTOM_PREFIXES = {};

// 1. ปรับช่องกรอกผู้เข้าแข่งขันในฟอร์มรับสมัครทันทีที่เลือกรายการแข่งขัน
const _origUpdateRegDivisions = updateRegDivisions;
updateRegDivisions = function () {
  _origUpdateRegDivisions();
  const catId = document.getElementById("reg-category-select")?.value;
  const rule = CATEGORY_RULES_CONFIG[catId] || { min: 1, max: 2, label: "กรุณากรอกข้อมูลผู้เข้าแข่งขัน" };

  const hintEl = document.getElementById("team-size-hint");
  if (hintEl) {
    hintEl.textContent = catId ? `📌 เงื่อนไขรายการนี้: ${rule.label}` : "* กรุณาเลือกรายการแข่งขันใน STEP 3 เพื่อปรับจำนวนผู้เข้าแข่งขันอัตโนมัติ";
  }

  const m2Block = document.getElementById("member2-block");
  const m3Block = document.getElementById("member3-block");
  const m2Name = document.getElementById("member2Name");
  const m2NameEn = document.getElementById("member2NameEn");
  const m2Dob = document.getElementById("member2Dob");

  // จัดการช่องคนที่ 2
  if (m2Block) {
    if (rule.max >= 2) {
      m2Block.classList.remove("hidden");
      const isReq2 = rule.min >= 2;
      document.getElementById("member2-title").textContent = isReq2 ? "ผู้เข้าแข่งขันคนที่ 2 *" : "ผู้เข้าแข่งขันคนที่ 2 (เพิ่มเติมได้)";
      document.querySelectorAll(".req-star-2").forEach(s => s.style.display = isReq2 ? "inline" : "none");
      if (m2Name) m2Name.required = isReq2;
      if (m2NameEn) m2NameEn.required = isReq2;
      if (m2Dob) m2Dob.required = isReq2;
    } else {
      m2Block.classList.add("hidden");
      if (m2Name) { m2Name.required = false; m2Name.value = ""; }
      if (m2NameEn) { m2NameEn.required = false; m2NameEn.value = ""; }
      if (m2Dob) { m2Dob.required = false; m2Dob.value = ""; }
    }
  }

  // จัดการช่องคนที่ 3 (เปิดเฉพาะรายการที่ยังไม่ฟิกจำนวนคน)
  if (m3Block) {
    if (rule.max >= 3) {
      m3Block.classList.remove("hidden");
    } else {
      m3Block.classList.add("hidden");
      if (document.getElementById("member3Name")) document.getElementById("member3Name").value = "";
      if (document.getElementById("member3NameEn")) document.getElementById("member3NameEn").value = "";
      if (document.getElementById("member3Dob")) document.getElementById("member3Dob").value = "";
    }
  }
};

// 2. อัปเกรดการส่งฟอร์มรับสมัครให้รวมชื่อภาษาอังกฤษและสมาชิกคนที่ 1-3
handleRegistrationSubmit = async function (e) {
  e.preventDefault();
  const form = e.target;
  const btn = document.getElementById("submit-reg-btn");
  const slipInput = document.getElementById("slip-file-input");

  if (!GAS_WEB_APP_URL) return alert("⚠️ ยังไม่ได้ตั้งค่าลิงก์ GAS_WEB_APP_URL");

  const originalBtnText = btn.textContent;
  btn.disabled = true;
  btn.textContent = "⏳ กำลังอัปโหลดสลิปและบันทึกข้อมูล...";

  try {
    let slipBase64 = "", slipType = "";
    if (slipInput && slipInput.files && slipInput.files[0]) {
      const file = slipInput.files[0];
      if (file.size > 5 * 1024 * 1024) throw new Error("ขนาดไฟล์สลิปใหญ่เกิน 5MB");
      slipType = file.type;
      slipBase64 = await fileToBase64(file);
    }

    const fd = new FormData(form);
    const catSelect = document.getElementById("reg-category-select");
    const categoryName = catSelect.options[catSelect.selectedIndex]?.text || fd.get("category");

    // รวมชื่อไทย + ชื่ออังกฤษของโค้ช
    const coachFull = `${fd.get("coachName").trim()} (${fd.get("coachNameEn").trim()})`;

    // รวมข้อมูลผู้เข้าแข่งขันคนที่ 1, 2, 3 (ไทย + อังกฤษ)
    const m1 = `${fd.get("member1Name").trim()} (${fd.get("member1NameEn").trim()}) [อายุ ${fd.get("member1Age") || "-"} ปี, เสื้อ ${fd.get("member1ShirtSize")}, โทร ${fd.get("member1Phone") || "-"}]`;
    
    let m2 = "";
    if (fd.get("member2Name")?.trim()) {
      m2 = `${fd.get("member2Name").trim()} (${fd.get("member2NameEn")?.trim() || "-"}) [อายุ ${fd.get("member2Age") || "-"} ปี, เสื้อ ${fd.get("member2ShirtSize")}, โทร ${fd.get("member2Phone") || "-"}]`;
    }
    if (fd.get("member3Name")?.trim()) {
      const m3 = `${fd.get("member3Name").trim()} (${fd.get("member3NameEn")?.trim() || "-"}) [อายุ ${fd.get("member3Age") || "-"} ปี, เสื้อ ${fd.get("member3ShirtSize")}, โทร ${fd.get("member3Phone") || "-"}]`;
      m2 = m2 ? `${m2} | ${m3}` : m3;
    }

    const needReceipt = document.getElementById("need-receipt-checkbox")?.checked ? "ต้องการ" : "ไม่ต้องการ";
    const receiptDelivery = form.querySelector('input[name="receiptDelivery"]:checked')?.value || "";
    const taxInfo = needReceipt === "ต้องการ"
      ? `ชื่อ: ${fd.get("taxName")} | ที่อยู่: ${fd.get("taxAddress")} | เลขผู้เสียภาษี: ${fd.get("taxId") || "-"} | โทร: ${fd.get("taxPhone") || "-"} | อีเมล: ${fd.get("taxEmail") || "-"} | รับแบบ: ${receiptDelivery}`
      : "-";

    const payload = {
      action: "register",
      category: categoryName,
      division: fd.get("division"),
      teamName: fd.get("teamName").trim(),
      coachName: coachFull,
      institution: fd.get("institution").trim(),
      coachPhone: fd.get("coachPhone"),
      coachEmail: fd.get("coachEmail"),
      coachShirt: fd.get("coachShirtSize"),
      member1: m1,
      member2: m2,
      slipBase64, slipType, needReceipt, taxInfo,
      note: fd.get("note") || "-"
    };

    const res = await fetch(GAS_WEB_APP_URL, { method: "POST", body: JSON.stringify(payload) });
    const result = await res.json();

    if (result.status === "success") {
      form.reset();
      updateFeeDisplay();
      toggleReceiptFields();
      openThankYouModal();
      await loadSavedAdminSettings();
    } else {
      throw new Error(result.message || "เกิดข้อผิดพลาดในการบันทึกข้อมูล");
    }
  } catch (err) {
    alert("❌ ไม่สามารถลงทะเบียนได้: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = originalBtnText;
  }
};

// =========================================================
// ท่อนที่ 2: การ์ดแสดงรายชื่อทีมสไตล์ PYRC 2027 & ตั้งรหัส Prefix โดยแอดมิน
// =========================================================

// 1. ฟังก์ชันสร้างรหัสทีมอัตโนมัติ (เช่น SUMO-0001, SC2V-0002) ตาม Prefix ที่แอดมินตั้ง
function getTeamPrefix(categoryName) {
  const found = COMPETITION_DATA.find(c => categoryName.toUpperCase().includes(c.name.toUpperCase()));
  if (found) {
    if (CUSTOM_PREFIXES[found.id]) return CUSTOM_PREFIXES[found.id];
    if (CATEGORY_RULES_CONFIG[found.id]) return CATEGORY_RULES_CONFIG[found.id].prefix;
  }
  return "PYRC";
}

// 2. ฟังก์ชันล้างข้อมูลส่วนตัว (ตัด [อายุ, เสื้อ, โทร] ออกให้เหลือเฉพาะ ชื่อไทย (English Name))
function extractPublicName(rawStr) {
  if (!rawStr) return "";
  return rawStr.replace(/\[.*?\]/g, "").replace(/\(อายุ.*?\)/g, "").trim();
}

// แยกชื่อไทย กับ ชื่ออังกฤษ เพื่อจัดสีให้สวยงามตาม Brand Palette
function formatDualLangName(cleanName) {
  const match = cleanName.match(/^(.*?)\((.*?)\)$/);
  if (match) {
    return `<span class="pyrc-name-th">${match[1].trim()}</span> <span class="pyrc-name-en">(${match[2].trim()})</span>`;
  }
  return `<span class="pyrc-name-th">${cleanName}</span>`;
}

// 3. แสดงการ์ดรายชื่อผู้เข้าร่วม (ดีไซน์เฉพาะตัว PYRC 2027)
renderApplicantsTable = function (data) {
  const container = document.getElementById("applicants-cards-container");
  if (!container) return;

  const isAdmin = document.body.classList.contains("is-admin-mode");
  const listToShow = isAdmin ? allRegistrationsList : data;

  if (!listToShow || listToShow.length === 0) {
    container.innerHTML = `<div class="glass-card text-center" style="grid-column: 1 / -1;">ยังไม่มีรายชื่อผู้สมัคร</div>`;
    return;
  }

  // นับลำดับแยกตามรหัส Prefix ของแต่ละรายการ
  const prefixCounters = {};

  container.innerHTML = listToShow.map((item) => {
    const catFull = isAdmin ? `${item.category} (${item.division})` : item.category;
    const teamName = isAdmin ? item.teamName : item.team;
    const schoolName = isAdmin ? item.institution : item.school;
    const coachClean = extractPublicName(isAdmin ? item.coachName : item.coach);

    // สร้างรหัสทีม (เช่น SUMO-0001)
    const prefix = getTeamPrefix(catFull);
    prefixCounters[prefix] = (prefixCounters[prefix] || 0) + 1;
    const teamCode = `${prefix}-${String(prefixCounters[prefix]).padStart(4, "0")}`;

    // แยกรายชื่อผู้เข้าแข่งขัน (รองรับ 1 - 3 คน และซ่อนข้อมูลส่วนตัวทั้งหมด)
    let rawMembers = [];
    if (isAdmin) {
      if (item.member1) rawMembers.push(item.member1);
      if (item.member2) item.member2.split("|").forEach(m => rawMembers.push(m));
    } else if (item.members) {
      // แยกสมาชิกกรณีมีหลายคน
      rawMembers = item.members.split(/\]\s*,\s*|\s*\|\s*/).map(m => m.endsWith("]") ? m : m + "]");
    }

    const membersHtml = rawMembers
      .map(m => extractPublicName(m))
      .filter(Boolean)
      .map((name, idx) => `
        <div class="pyrc-member-line">
          <span class="pyrc-role-badge player">ผู้เข้าแข่งขัน ${idx + 1}</span>
          <div>${formatDualLangName(name)}</div>
        </div>
      `).join("");

    // ป้ายสถานะและปุ่มลบ (แสดงเฉพาะตอนอยู่ในโหมดแอดมิน)
    let adminControlsHtml = "";
    if (isAdmin) {
      const pillClass = item.status === "ยืนยันแล้ว" ? "approved" : (item.status === "สลิปไม่ถูกต้อง" ? "rejected" : "pending");
      adminControlsHtml = `
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="status-pill ${pillClass}">${item.status}</span>
          <button class="btn-danger-sm" style="padding:3px 8px; font-size:0.75rem;" onclick="event.stopPropagation(); quickDeleteApplicant(${item.rowIndex}, '${teamName.replace(/'/g, "")}')" title="ลบทีมนี้">🗑️</button>
        </div>
      `;
    }

    return `
      <div class="team-list-card" ${isAdmin ? `onclick="openEditApplicantModal(${item.rowIndex})" title="คลิกเพื่อดูข้อมูลละเอียดและแก้ไข"` : ""}>
        <div class="team-card-top">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span class="pyrc-team-id-pill">${teamCode}</span>
            <span class="pyrc-team-title">${teamName}</span>
          </div>
          ${adminControlsHtml}
        </div>

        <div style="margin-bottom: 12px;">
          <span class="pyrc-cat-tag">🏆 ${catFull}</span>
        </div>

        <div class="team-members-list">
          ${membersHtml}
          <div class="pyrc-member-line" style="margin-top:4px;">
            <span class="pyrc-role-badge coach">โค้ช / ผู้ควบคุมทีม</span>
            <div>${formatDualLangName(coachClean)}</div>
          </div>
        </div>

        <div class="pyrc-school-footer">
          🏫 สถาบัน / สังกัด: <strong style="color:#EDF3F7;">${schoolName}</strong>
        </div>
      </div>
    `;
  }).join("");
};

// 4. แทรกช่องตั้งค่ารหัสนำหน้า (Prefix) ในแผงควบคุมแอดมิน (Admin Dashboard)
function injectPrefixSettingsUI() {
  const controlPanel = document.getElementById("admin-tab-control");
  if (!controlPanel || document.getElementById("prefix-config-box")) return;

  const rowsHtml = COMPETITION_DATA.map(cat => {
    const defVal = CUSTOM_PREFIXES[cat.id] || CATEGORY_RULES_CONFIG[cat.id]?.prefix || "PYRC";
    return `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px;">
        <span style="font-size:0.88rem; color:#EDF3F7;">${cat.name}</span>
        <input type="text" id="prefix-input-${cat.id}" value="${defVal}" maxlength="8" style="width:110px; text-transform:uppercase; text-align:center; padding:5px 8px;">
      </div>
    `;
  }).join("");

  const submitBtn = controlPanel.querySelector("button[onclick='saveAdminSettings()']");
  if (submitBtn) {
    submitBtn.insertAdjacentHTML("beforebegin", `
      <div id="prefix-config-box" style="background:rgba(2,24,46,0.6); border:1px solid rgba(57,198,244,0.35); border-radius:12px; padding:15px; margin:15px 0;">
        <label style="color:#39C6F4; font-weight:700; margin-bottom:10px; display:block;">🏷️ ตั้งค่ารหัสนำหน้าทีม (Prefix) ของแต่ละรายการ</label>
        ${rowsHtml}
      </div>
    `);
  }
}

// บันทึกและโหลดค่า Prefix ร่วมกับ Google Sheets
const _prefixSaveLive = saveAllLiveChanges;
saveAllLiveChanges = async function (silent = false) {
  COMPETITION_DATA.forEach(cat => {
    const inp = document.getElementById("prefix-input-" + cat.id);
    if (inp && inp.value.trim()) {
      CUSTOM_PREFIXES[cat.id] = inp.value.trim().toUpperCase();
    }
  });

  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};
  baseSettings.customPrefixes = JSON.stringify(CUSTOM_PREFIXES);
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));

  filterApplicants();
  await _prefixSaveLive(silent);
};

const _prefixSaveMain = saveAdminSettings;
saveAdminSettings = async function () {
  COMPETITION_DATA.forEach(cat => {
    const inp = document.getElementById("prefix-input-" + cat.id);
    if (inp && inp.value.trim()) {
      CUSTOM_PREFIXES[cat.id] = inp.value.trim().toUpperCase();
    }
  });
  await _prefixSaveMain();
  await saveAllLiveChanges(true);
};

const _prefixApplySettings = applySettingsToUI;
applySettingsToUI = function (data) {
  _prefixApplySettings(data);
  if (data && data.customPrefixes) {
    try {
      CUSTOM_PREFIXES = typeof data.customPrefixes === "string" ? JSON.parse(data.customPrefixes) : data.customPrefixes;
      COMPETITION_DATA.forEach(cat => {
        const inp = document.getElementById("prefix-input-" + cat.id);
        if (inp && CUSTOM_PREFIXES[cat.id]) inp.value = CUSTOM_PREFIXES[cat.id];
      });
    } catch (e) { console.error(e); }
  }
  filterApplicants();
};

document.addEventListener("DOMContentLoaded", () => {
  injectPrefixSettingsUI();
  updateRegDivisions();
});

// =========================================================
// แก้ปัญหารูปภาพจาก Google Drive โดนบล็อก -> เก็บรูปขนาดพอดีใน Settings โดยตรง (ขึ้น 100%)
// =========================================================

// 1. ย่อขนาดโลโก้ให้คมชัดและไฟล์เล็กพอสำหรับเก็บใน Google Sheets (ไม่เกิน 40KB ต่อรูป)
function createEmbeddableLogo(file, maxWidth = 360) {
  return new Promise((resolve, reject) => {
    const isPng = file.type === "image/png" || file.type === "image/webp";
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("อ่านไฟล์ภาพไม่สำเร็จ"));
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > maxWidth) {
          h = Math.round(h * (maxWidth / w));
          w = maxWidth;
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        // รักษาพื้นหลังโปร่งใสสำหรับ PNG หรือบีบอัด JPEG สำหรับภาพทึบ
        let dataUrl = isPng ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.85);
        // หากไฟล์ PNG ยังใหญ่เกิน 45,000 ตัวอักษร ให้ลดขนาดลงอีกนิดเพื่อให้ไม่เกินลิมิตช่องชีต (50,000 ตัวอักษร)
        if (dataUrl.length > 45000) {
          const scale = 0.7;
          canvas.width = Math.round(w * scale);
          canvas.height = Math.round(h * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          dataUrl = isPng ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.8);
        }
        resolve(dataUrl);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// 2. เขียนทับฟังก์ชันเพิ่มสปอนเซอร์ ให้ฝังภาพลงระบบโดยตรง (ไม่ผ่านลิงก์ Drive ที่โดนบล็อก)
addSponsorDirect = async function (input, tier) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const name = file.name.replace(/\.[^/.]+$/, "");

  try {
    const embeddedUrl = await createEmbeddableLogo(file, 320);
    if (!SPONSORS_DATA[tier]) SPONSORS_DATA[tier] = [];
    SPONSORS_DATA[tier].push({ name, url: embeddedUrl });

    renderAllSponsors();
    await saveAllLiveChanges(true);
    alert("✅ เพิ่มโลโก้สปอนเซอร์เรียบร้อยแล้ว!");
  } catch (err) {
    alert("⚠️ เพิ่มสปอนเซอร์ไม่สำเร็จ: " + err.message);
  }
  input.value = "";
};

// 3. เขียนทับฟังก์ชันเปลี่ยนโลโก้สถานที่ / โลโก้งาน / QR รับเงิน ให้แสดงผล 100% เช่นกัน
uploadAndReplaceImage = async function (input, imgSelector, folderName, fileName) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];

  try {
    const embeddedUrl = await createEmbeddableLogo(file, 420);
    const imgEl = document.querySelector(imgSelector);
    if (imgEl) {
      imgEl.src = embeddedUrl;
      imgEl.style.display = "inline-block";
      imgEl.removeAttribute("onerror");
      const fallback = imgEl.parentElement.querySelector(".payap-fallback, .qr-fallback, .pyrc-badge-fallback, .logo-fallback");
      if (fallback) fallback.style.display = "none";
    }
    await saveAllLiveChanges(true);
    alert("✅ เปลี่ยนรูปภาพและบันทึกเรียบร้อยแล้ว!");
  } catch (err) {
    alert("⚠️ เปลี่ยนรูปภาพไม่สำเร็จ: " + err.message);
  }
  input.value = "";
};

// =========================================================
// ลบไฟล์ใน Google Drive อัตโนมัติเมื่อกด - ลบสปอนเซอร์ หรือกด 🗑️ ลบทีม
// =========================================================

// 1. แก้ไขฟังก์ชัน removeSponsor ให้สั่งลบไฟล์ใน Drive ด้วย
removeSponsor = async function (tier, index) {
  if (!confirm("ต้องการลบโลโก้สปอนเซอร์นี้ (และลบไฟล์ใน Google Drive) ใช่หรือไม่?")) return;

  const targetSponsor = SPONSORS_DATA[tier]?.[index];
  SPONSORS_DATA[tier].splice(index, 1);
  renderAllSponsors();
  await saveAllLiveChanges(true);

  // ส่งคำสั่งตามไปลบไฟล์ใน Google Drive
  if (GAS_WEB_APP_URL && targetSponsor) {
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "deleteDriveFile",
          folderName: "Sponsors_" + tier,
          fileName: targetSponsor.name,
          fileUrl: targetSponsor.url
        })
      });
    } catch (err) {
      console.error("Delete sponsor file in Drive failed:", err);
    }
  }
};

// 2. เสริมฟังก์ชันลบทีมผู้สมัคร ให้ตามไปลบรูปสลิปใน Drive ทิ้งด้วยเช่นกัน
const _prevQuickDelete = quickDeleteApplicant;
quickDeleteApplicant = async function (rowIndex, teamName) {
  const targetItem = allRegistrationsList.find(x => Number(x.rowIndex) === Number(rowIndex));
  const slipUrlToDelete = targetItem ? targetItem.slipUrl : "";

  await _prevQuickDelete(rowIndex, teamName);

  if (GAS_WEB_APP_URL && slipUrlToDelete && slipUrlToDelete.startsWith("http")) {
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "deleteDriveFile",
          fileUrl: slipUrlToDelete
        })
      });
    } catch (err) {
      console.error("Delete slip file in Drive failed:", err);
    }
  }
};


// =========================================================
// ระบบการ์ดกติกาโฉมใหม่ + แอดมินเปลี่ยนรูปมาสคอต & แก้กติกาได้ทันที
// =========================================================
let CUSTOM_CATEGORY_ASSETS = {}; // เก็บรูปมาสคอตและข้อมูลกติกาที่แอดมินแก้ไข

// 1. วาดการ์ดกติกาทั้ง 7 รายการ (สไตล์สะอาดตา + ปุ่มเปลี่ยนรูปสำหรับแอดมิน)
renderCategories = function () {
  const container = document.getElementById("categories")?.querySelector(".container");
  if (!container) return;

  let grid = container.querySelector(".categories-grid");
  if (!grid) {
    grid = document.createElement("div");
    grid.className = "categories-grid";
    container.appendChild(grid);
  }

  grid.innerHTML = COMPETITION_DATA.map((cat, idx) => {
    const numStr = String(idx + 1).padStart(2, "0");
    const custom = CUSTOM_CATEGORY_ASSETS[cat.id] || {};
    const imgSrc = custom.img || cat.img;
    const teamText = custom.teamSize || cat.teamSize;

    return `
      <div class="category-card" onclick="openRuleModal(${idx})">
        <div class="cat-card-top">
          <label class="admin-only-ctrl btn-edit-mascot" onclick="event.stopPropagation();" title="เปลี่ยนรูปมาสคอตรายการนี้">
            📷 เปลี่ยนรูป <input type="file" accept="image/*" hidden onchange="changeCategoryMascot(this, '${cat.id}')">
          </label>
          <img id="cat-img-${cat.id}" src="${imgSrc}" alt="${cat.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
          <span style="display:none; font-size:4.2rem;">${cat.emoji}</span>
        </div>
        <div class="cat-card-body">
          <div class="cat-title-row">
            <span class="cat-num">${numStr}</span>
            <h3 class="cat-name-text">${cat.name}</h3>
          </div>
          <div class="cat-team-info">👥 ${teamText}</div>
        </div>
        <div class="cat-card-footer">View Details &rarr;</div>
      </div>
    `;
  }).join("");
};

// 2. ฟังก์ชันเปลี่ยนรูปมาสคอตหน้าการ์ดทันที + ซิงก์ขึ้น Google Sheets
async function changeCategoryMascot(input, catId) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];

  try {
    const embeddedUrl = await createEmbeddableLogo(file, 360);
    if (!CUSTOM_CATEGORY_ASSETS[catId]) CUSTOM_CATEGORY_ASSETS[catId] = {};
    CUSTOM_CATEGORY_ASSETS[catId].img = embeddedUrl;

    renderCategories();
    await saveAllLiveChanges(true);
    alert("✅ เปลี่ยนรูปมาสคอตเรียบร้อยแล้ว!");
  } catch (err) {
    alert("⚠️ เปลี่ยนรูปมาสคอตไม่สำเร็จ: " + err.message);
  }
  input.value = "";
}

// 3. อัปเกรดหน้าต่างดูรายละเอียดกติกา (View Details) ให้แอดมินแก้ไขข้อความและลิงก์ PDF ได้
const _origOpenRuleModal = openRuleModal;
openRuleModal = function (index) {
  const cat = COMPETITION_DATA[index];
  const custom = CUSTOM_CATEGORY_ASSETS[cat.id] || {};
  const isAdmin = document.body.classList.contains("is-admin-mode");

  // ใช้รูปมาสคอตล่าสุด (ที่แอดมินเปลี่ยนไว้หรือรูปเริ่มต้น)
  const imgEl = document.getElementById("modal-rule-img");
  imgEl.src = custom.img || cat.img;
  imgEl.style.display = "inline-block";
  imgEl.onerror = () => { imgEl.style.display = "none"; };

  document.getElementById("modal-rule-title").textContent = cat.name;
  document.getElementById("modal-rule-subtitle").textContent = cat.name;

  const fees = cat.divisions.map(d => `${d.name}: ${d.fee.toLocaleString()} บ.`).join(" | ");
  const teamText = custom.teamSize || cat.teamSize;
  document.getElementById("modal-rule-meta").textContent = `${teamText} • ${fees}`;

  const formatText = custom.format || cat.format;
  const sizeText = custom.size || cat.size;
  const scoringText = custom.scoring || cat.scoring;
  const pdfLink = custom.pdfUrl || cat.pdfUrl || "#";

  const pdfBtn = document.getElementById("modal-rule-pdf");
  if (pdfBtn) pdfBtn.href = pdfLink;

  const detailsBox = document.getElementById("modal-rule-details");
  if (isAdmin) {
    // โหมดแอดมิน: แสดงช่องให้แก้ไขรายละเอียดกติกาและลิงก์ PDF ได้ทันที
    detailsBox.innerHTML = `
      <div class="form-group">
        <label>จำนวนผู้เข้าแข่งขันต่อทีม (แสดงหน้าการ์ด)</label>
        <input type="text" id="edit-rule-teamSize" value="${teamText}">
      </div>
      <div class="form-group">
        <label>1. รูปแบบการแข่งขัน</label>
        <textarea id="edit-rule-format" rows="2">${formatText}</textarea>
      </div>
      <div class="form-group">
        <label>2. ขนาดและข้อกำหนดหุ่นยนต์</label>
        <textarea id="edit-rule-size" rows="2">${sizeText}</textarea>
      </div>
      <div class="form-group">
        <label>3. วิธีการนับคะแนน</label>
        <textarea id="edit-rule-scoring" rows="2">${scoringText}</textarea>
      </div>
      <div class="form-group">
        <label>ลิงก์ไฟล์ PDF กติกาฉบับเต็ม (Google Drive PDF Link)</label>
        <input type="text" id="edit-rule-pdf" value="${pdfLink}" placeholder="https://...">
      </div>
      <button class="btn-submit-full" onclick="saveCategoryRuleEdit('${cat.id}', ${index})">💾 บันทึกการแก้ไขกติการายการนี้</button>
    `;
  } else {
    // โหมดคนทั่วไป: แสดงรายละเอียดกติกาปกติ
    detailsBox.innerHTML = `
      <p><strong>1. รูปแบบการแข่งขัน:</strong> ${formatText}</p>
      <p><strong>2. ขนาดและข้อกำหนดหุ่นยนต์:</strong> ${sizeText}</p>
      <p><strong>3. วิธีการนับคะแนน:</strong> ${scoringText}</p>
    `;
  }

  openModal("rule-modal");
};

async function saveCategoryRuleEdit(catId, index) {
  if (!CUSTOM_CATEGORY_ASSETS[catId]) CUSTOM_CATEGORY_ASSETS[catId] = {};
  CUSTOM_CATEGORY_ASSETS[catId].teamSize = document.getElementById("edit-rule-teamSize").value.trim();
  CUSTOM_CATEGORY_ASSETS[catId].format = document.getElementById("edit-rule-format").value.trim();
  CUSTOM_CATEGORY_ASSETS[catId].size = document.getElementById("edit-rule-size").value.trim();
  CUSTOM_CATEGORY_ASSETS[catId].scoring = document.getElementById("edit-rule-scoring").value.trim();
  CUSTOM_CATEGORY_ASSETS[catId].pdfUrl = document.getElementById("edit-rule-pdf").value.trim() || "#";

  renderCategories();
  await saveAllLiveChanges(true);
  alert("✅ บันทึกกติกาและลิงก์ PDF เรียบร้อยแล้ว!");
  openRuleModal(index);
}

// 4. เชื่อมการบันทึกและโหลดข้อมูลมาสคอต/กติกาเข้ากับ Google Sheets
const _catSaveLive = saveAllLiveChanges;
saveAllLiveChanges = async function (silent = false) {
  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};
  baseSettings.customCategories = JSON.stringify(CUSTOM_CATEGORY_ASSETS);
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));
  await _catSaveLive(silent);
};

const _catApplySettings = applySettingsToUI;
applySettingsToUI = function (data) {
  _catApplySettings(data);
  if (data && data.customCategories) {
    try {
      CUSTOM_CATEGORY_ASSETS = typeof data.customCategories === "string" ? JSON.parse(data.customCategories) : data.customCategories;
    } catch (e) { console.error(e); }
  }
  renderCategories();
};

document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
});

// =========================================================
// อัปเกรด 3 ระบบ: 1) จำฟอนต์ถาวรไม่รีเซ็ต 2) สมัครตรงจากหน้ากติกา 3) รหัสทีมแยกรุ่นอัตโนมัติ
// =========================================================

// 1. แก้ไขฟังก์ชันเปลี่ยนฟอนต์ให้บันทึกค่าลง LocalStorage ทันทีและจำค่าถาวร
changeSiteFont = function (fontVal) {
  if (!fontVal) return;
  document.documentElement.style.setProperty("--site-font", fontVal);
  document.body.style.fontFamily = fontVal;

  const sel = document.getElementById("admin-font-select");
  if (sel) sel.value = fontVal;

  // บันทึกลงเครื่องทันทีกันรีเซ็ต
  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};
  baseSettings.siteFont = fontVal;
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));
};

// บังคับโหลดฟอนต์ทันทีที่เปิดหน้าเว็บ
document.addEventListener("DOMContentLoaded", () => {
  const raw = localStorage.getItem("pyrc_admin_settings");
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed.siteFont) changeSiteFont(parsed.siteFont);
    } catch (e) {}
  }
});

// 2. กดปุ่ม "สมัครรายการนี้" ในหน้าต่างกติกา -> ข้ามไปหน้าสมัครและเลือกรายการนั้นให้อัตโนมัติ
const _ruleModalWithDirectReg = openRuleModal;
openRuleModal = function (index) {
  _ruleModalWithDirectReg(index);
  const cat = COMPETITION_DATA[index];
  const regBtn = document.querySelector("#rule-modal .btn-outline-sm");
  if (regBtn && cat) {
    regBtn.setAttribute("onclick", `registerDirectFromCategory('${cat.id}')`);
  }
};

function registerDirectFromCategory(catId) {
  closeModal("rule-modal");
  navigateTo("register");
  const catSelect = document.getElementById("reg-category-select");
  if (catSelect) {
    catSelect.value = catId;
    updateRegDivisions(); // โหลดรายการรุ่นและปรับจำนวนสมาชิก 1-3 คนให้อัตโนมัติทันที
    // เลื่อนโฟกัสไปที่ช่องเลือกประเภท/รุ่นให้ผู้สมัครเลือกต่อได้เลย
    const divSelect = document.getElementById("reg-division-select");
    if (divSelect) divSelect.focus();
  }
}

// 3. ฟังก์ชันดึงอักษรตัวแรกของรุ่น (เช่น Junior -> J, Open -> O, Senior -> S, 500g -> 5)
function getDivisionInitial(divisionStr) {
  if (!divisionStr) return "";
  // ค้นหาตัวอักษรภาษาอังกฤษตัวพิมพ์ใหญ่หรือตัวเลขตัวแรกในชื่อรุ่น (เช่น Junior -> J, Open -> O, 500g -> 5)
  const engMatch = divisionStr.match(/[A-Za-z0-9]/);
  if (engMatch) {
    return engMatch[0].toUpperCase();
  }
  return divisionStr.trim().charAt(0).toUpperCase();
}

// 4. อัปเกรดการ์ดแสดงรายชื่อทีมให้สร้างรหัสแบบ [Prefix][ตัวแรกรุ่น]-[เลขรันแยกรุ่น] (เช่น SC2VJ-0001)
renderApplicantsTable = function (data) {
  const container = document.getElementById("applicants-cards-container");
  if (!container) return;

  const isAdmin = document.body.classList.contains("is-admin-mode");
  const listToShow = isAdmin ? allRegistrationsList : data;

  if (!listToShow || listToShow.length === 0) {
    container.innerHTML = `<div class="glass-card text-center" style="grid-column: 1 / -1;">ยังไม่มีรายชื่อผู้สมัคร</div>`;
    return;
  }

  // นับลำดับแยกตามรหัสเต็ม (Prefix + ตัวแรกรุ่น เช่น SC2VJ, SC2VO)
  const codeCounters = {};

  container.innerHTML = listToShow.map((item) => {
    const catFull = isAdmin ? `${item.category} (${item.division})` : item.category;
    const teamName = isAdmin ? item.teamName : item.team;
    const schoolName = isAdmin ? item.institution : item.school;
    const coachClean = extractPublicName(isAdmin ? item.coachName : item.coach);

    // ดึงชื่อรุ่นออกมาหาตัวอักษรตัวแรก
    let divName = isAdmin ? item.division : "";
    if (!divName && catFull.includes("(")) {
      const m = catFull.match(/\(([^)]+)\)/);
      if (m) divName = m[1];
    }

    const prefix = getTeamPrefix(catFull);
    const divChar = getDivisionInitial(divName);
    const fullCodePrefix = `${prefix}${divChar}`; // เช่น SC2VJ, SC2VO, SUMO5

    codeCounters[fullCodePrefix] = (codeCounters[fullCodePrefix] || 0) + 1;
    const teamCode = `${fullCodePrefix}-${String(codeCounters[fullCodePrefix]).padStart(4, "0")}`;

    let rawMembers = [];
    if (isAdmin) {
      if (item.member1) rawMembers.push(item.member1);
      if (item.member2) item.member2.split("|").forEach(m => rawMembers.push(m));
    } else if (item.members) {
      rawMembers = item.members.split(/\]\s*,\s*|\s*\|\s*/).map(m => m.endsWith("]") ? m : m + "]");
    }

    const membersHtml = rawMembers
      .map(m => extractPublicName(m))
      .filter(Boolean)
      .map((name, idx) => `
        <div class="pyrc-member-line">
          <span class="pyrc-role-badge player">ผู้เข้าแข่งขัน ${idx + 1}</span>
          <div>${formatDualLangName(name)}</div>
        </div>
      `).join("");

    let adminControlsHtml = "";
    if (isAdmin) {
      const pillClass = item.status === "ยืนยันแล้ว" ? "approved" : (item.status === "สลิปไม่ถูกต้อง" ? "rejected" : "pending");
      adminControlsHtml = `
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="status-pill ${pillClass}">${item.status}</span>
          <button class="btn-danger-sm" style="padding:3px 8px; font-size:0.75rem;" onclick="event.stopPropagation(); quickDeleteApplicant(${item.rowIndex}, '${teamName.replace(/'/g, "")}')" title="ลบทีมนี้">🗑️</button>
        </div>
      `;
    }

    return `
      <div class="team-list-card" ${isAdmin ? `onclick="openEditApplicantModal(${item.rowIndex})" title="คลิกเพื่อดูข้อมูลละเอียดและแก้ไข"` : ""}>
        <div class="team-card-top">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span class="pyrc-team-id-pill">${teamCode}</span>
            <span class="pyrc-team-title">${teamName}</span>
          </div>
          ${adminControlsHtml}
        </div>

        <div style="margin-bottom: 12px;">
          <span class="pyrc-cat-tag">🏆 ${catFull}</span>
        </div>

        <div class="team-members-list">
          ${membersHtml}
          <div class="pyrc-member-line" style="margin-top:4px;">
            <span class="pyrc-role-badge coach">โค้ช / ผู้ควบคุมทีม</span>
            <div>${formatDualLangName(coachClean)}</div>
          </div>
        </div>

        <div class="pyrc-school-footer">
          🏫 สถาบัน / สังกัด: <strong style="color:#EDF3F7;">${schoolName}</strong>
        </div>
      </div>
    `;
  }).join("");
};

// ปรับป้ายประเภทการแข่งขันหน้าการ์ดให้สั้นกระชับเหลือแค่ "ประเภททีม" หรือ "ประเภทเดี่ยว"
const _compactRenderCategories = renderCategories;
renderCategories = function () {
  _compactRenderCategories();
  document.querySelectorAll(".cat-team-info").forEach(el => {
    const txt = el.textContent || "";
    if (txt.includes("เดี่ยว") && !txt.includes("ทีม")) {
      el.textContent = "👤 ประเภทเดี่ยว";
    } else {
      el.textContent = "👥 ประเภททีม";
    }
  });
};
renderCategories();

// เปิดสิทธิ์แก้ไขสดให้กับข้อความในหน้า ABOUT โฉมใหม่
const _aboutLiveEditSelectors = [
  ".about-banner-title", ".about-banner-sub",
  ".about-section-heading", ".about-body-p",
  ".about-card-heading", ".about-date-large", ".about-detail-text strong", ".about-detail-text span"
];

const _prevEnableAdminAbout = enableAdminLiveMode;
enableAdminLiveMode = function () {
  _prevEnableAdminAbout();
  _aboutLiveEditSelectors.forEach((sel, i) => {
    document.querySelectorAll(sel).forEach((el, j) => {
      el.setAttribute("contenteditable", "true");
      el.setAttribute("data-editable", `about_v2_${i}_${j}`);
    });
  });
};

const _prevApplyAboutTexts = applySettingsToUI;
applySettingsToUI = function (data) {
  _prevApplyAboutTexts(data);
  if (data && data.liveTexts) {
    try {
      const texts = typeof data.liveTexts === "string" ? JSON.parse(data.liveTexts) : data.liveTexts;
      _aboutLiveEditSelectors.forEach((sel, i) => {
        document.querySelectorAll(sel).forEach((el, j) => {
          const key = `about_v2_${i}_${j}`;
          if (texts[key] !== undefined) el.innerHTML = texts[key];
        });
      });
    } catch (e) {}
  }
};

// =========================================================
// แก้ระบบจำเวลานับถอยหลังถาวร + ระบบเปลี่ยนไอคอนเองได้ทุกจุด
// =========================================================
let CUSTOM_ICONS_DATA = {};

function triggerCustomIconUpload(iconKey) {
  if (!document.body.classList.contains("is-admin-mode")) return;
  const fileInp = document.getElementById("file-" + iconKey);
  if (fileInp) fileInp.click();
}

async function handleCustomIconFile(input, iconKey) {
  if (!input.files || !input.files[0]) return;
  try {
    const embeddedUrl = await createEmbeddableLogo(input.files[0], 128);
    CUSTOM_ICONS_DATA[iconKey] = embeddedUrl;
    applyCustomIconToDOM(iconKey, embeddedUrl);
    await saveAllLiveChanges(true);
    alert("✅ เปลี่ยนไอคอนเรียบร้อยแล้ว!");
  } catch (err) {
    alert("⚠️ เปลี่ยนไอคอนไม่สำเร็จ: " + err.message);
  }
  input.value = "";
}

function applyCustomIconToDOM(iconKey, url) {
  if (!url) return;
  const imgEl = document.getElementById("img-" + iconKey);
  const svgEl = document.getElementById("svg-" + iconKey);
  if (imgEl) {
    imgEl.src = url;
    imgEl.classList.remove("hidden");
  }
  if (svgEl) {
    svgEl.classList.add("hidden");
  }
}

// บังคับรวมค่า Countdown Target ล่าสุดทุกครั้งที่กดบันทึก (ทั้งปุ่มในหน้าต่างตั้งค่า และปุ่มบันทึกทั้งหมดด้านล่าง)
saveAdminSettings = async function () {
  const targetVal = document.getElementById("admin-countdown-target")?.value || "";
  if (targetVal) {
    const cleanTarget = targetVal.length === 16 ? targetVal + ":00" : targetVal;
    initCountdown(cleanTarget);
  }
  await saveAllLiveChanges(false);
};

const _masterSaveLive = saveAllLiveChanges;
saveAllLiveChanges = async function (silent = false) {
  const targetVal = document.getElementById("admin-countdown-target")?.value || "";
  const statusVal = document.getElementById("admin-reg-status")?.value || "OPEN";
  const regDateVal = document.getElementById("admin-reg-date-input")?.value.trim() || "";
  const announceVal = document.getElementById("admin-announcement-input")?.value.trim() || "";

  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};

  if (targetVal) baseSettings.target = targetVal;
  baseSettings.status = statusVal;
  if (regDateVal) baseSettings.regDate = regDateVal;
  baseSettings.announce = announceVal;
  baseSettings.customIcons = JSON.stringify(CUSTOM_ICONS_DATA);

  localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));

  // อัปเดตหน้าจอทันที
  if (targetVal) {
    const cleanTarget = targetVal.length === 16 ? targetVal + ":00" : targetVal;
    initCountdown(cleanTarget);
  }
  const closedBox = document.getElementById("registration-closed-box");
  if (closedBox) closedBox.classList.toggle("hidden", statusVal === "OPEN");

  await _masterSaveLive(silent);
};

// โหลดไอคอนที่แอดมินอัปโหลดไว้และค่า Countdown ทันทีที่เปิดเว็บ
const _masterApplySettings = applySettingsToUI;
applySettingsToUI = function (data) {
  _masterApplySettings(data);
  if (!data) return;

  if (data.target) {
    const formatted = formatForDateTimeLocal(data.target);
    const inp = document.getElementById("admin-countdown-target");
    if (inp && formatted) inp.value = formatted;
    if (formatted) initCountdown(formatted + ":00");
  }

  if (data.customIcons) {
    try {
      CUSTOM_ICONS_DATA = typeof data.customIcons === "string" ? JSON.parse(data.customIcons) : data.customIcons;
      Object.keys(CUSTOM_ICONS_DATA).forEach(k => applyCustomIconToDOM(k, CUSTOM_ICONS_DATA[k]));
    } catch (e) { console.error(e); }
  }
};

// =========================================================
// เปิดสิทธิ์แก้ไขสดให้ Footer + แบนเนอร์กติกา + เปลี่ยนภาพแบนเนอร์ + QR LINE
// =========================================================
let CUSTOM_BANNERS_DATA = {};

// 1. ฟังก์ชันเปลี่ยนภาพแบนเนอร์ส่วนบนของหน้า ABOUT และ CATEGORIES
async function changeSectionBanner(input, bannerKey, imgElementId) {
  if (!input.files || !input.files[0]) return;
  try {
    // ย่อภาพแนวยาวให้กว้างสูงสุด 1100px คุณภาพกำลังดีไม่เกินลิมิต Google Sheets
    const embeddedUrl = await createEmbeddableLogo(input.files[0], 1100);
    CUSTOM_BANNERS_DATA[bannerKey] = embeddedUrl;
    const imgEl = document.getElementById(imgElementId);
    if (imgEl) imgEl.src = embeddedUrl;
    await saveAllLiveChanges(true);
    alert("✅ เปลี่ยนภาพแบนเนอร์และซิงก์เรียบร้อยแล้ว!");
  } catch (err) {
    alert("⚠️ เปลี่ยนภาพแบนเนอร์ไม่สำเร็จ: " + err.message);
  }
  input.value = "";
}

// 2. แทรกปุ่มเปลี่ยนรูป QR Code LINE OpenChat ในหน้าต่างขอบคุณ (เมื่ออยู่ในโหมดแอดมิน)
function injectLineQrUploadBtn() {
  const tyModal = document.querySelector("#thankyou-modal .modal-content");
  if (!tyModal || document.getElementById("btn-edit-line-qr")) return;
  const qrBox = tyModal.querySelector(".qr-image-box");
  if (qrBox) {
    qrBox.insertAdjacentHTML("afterend", `
      <div id="btn-edit-line-qr" class="admin-only-ctrl" style="margin-top:10px; justify-content:center;">
        <label class="btn-change-img-overlay" style="cursor:pointer;">
          📷 เปลี่ยนรูป QR LINE OpenChat <input type="file" accept="image/*" hidden onchange="changeSectionBanner(this, 'qrLineImg', 'img-qr-line')">
        </label>
      </div>
    `);
    const img = qrBox.querySelector("img");
    if (img) img.id = "img-qr-line";
  }
}

// 3. รวมข้อความใน Footer, แบนเนอร์กติกา และหน้าต่าง LINE เข้าโหมดแก้ไขสด
const _extraEditableSelectors = [
  ".cat-banner-title", ".cat-banner-sub",
  ".footer-brand h4", ".footer-brand p",
  ".footer-line-box p", "#thankyou-modal h3", "#thankyou-modal p"
];

const _prevEnableFooterBanner = enableAdminLiveMode;
enableAdminLiveMode = function () {
  _prevEnableFooterBanner();
  injectLineQrUploadBtn();
  _extraEditableSelectors.forEach((sel, i) => {
    document.querySelectorAll(sel).forEach((el, j) => {
      el.setAttribute("contenteditable", "true");
      el.setAttribute("data-editable", `extra_v3_${i}_${j}`);
    });
  });
};

const _prevSaveFooterBanner = saveAllLiveChanges;
saveAllLiveChanges = async function (silent = false) {
  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};
  baseSettings.customBanners = JSON.stringify(CUSTOM_BANNERS_DATA);
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));
  await _prevSaveFooterBanner(silent);
};

const _prevApplyFooterBanner = applySettingsToUI;
applySettingsToUI = function (data) {
  _prevApplyFooterBanner(data);
  if (!data) return;

  if (data.liveTexts) {
    try {
      const texts = typeof data.liveTexts === "string" ? JSON.parse(data.liveTexts) : data.liveTexts;
      _extraEditableSelectors.forEach((sel, i) => {
        document.querySelectorAll(sel).forEach((el, j) => {
          const key = `extra_v3_${i}_${j}`;
          if (texts[key] !== undefined) el.innerHTML = texts[key];
        });
      });
    } catch (e) {}
  }

  if (data.customBanners) {
    try {
      CUSTOM_BANNERS_DATA = typeof data.customBanners === "string" ? JSON.parse(data.customBanners) : data.customBanners;
      if (CUSTOM_BANNERS_DATA.bannerAbout && document.getElementById("img-banner-about")) {
        document.getElementById("img-banner-about").src = CUSTOM_BANNERS_DATA.bannerAbout;
      }
      if (CUSTOM_BANNERS_DATA.bannerCategories && document.getElementById("img-banner-categories")) {
        document.getElementById("img-banner-categories").src = CUSTOM_BANNERS_DATA.bannerCategories;
      }
      if (CUSTOM_BANNERS_DATA.qrLineImg) {
        const lineImg = document.querySelector("#thankyou-modal .qr-image-box img");
        if (lineImg) {
          lineImg.src = CUSTOM_BANNERS_DATA.qrLineImg;
          lineImg.style.display = "inline-block";
          if (lineImg.nextElementSibling) lineImg.nextElementSibling.style.display = "none";
        }
      }
    } catch (e) {}
  }
};

// =========================================================
// แก้ไขระบบฟอนต์ให้เปลี่ยนปุ๊บซิงก์ลง Google Sheets ปั๊บ (ไม่เด้งกลับฟอนต์เก่า)
// =========================================================

// 1. ฟังก์ชันเปลี่ยนฟอนต์ทั้งเว็บ (ใช้ได้ทั้งภาษาไทยและภาษาอังกฤษ)
function applyFontDirectly(fontVal) {
  if (!fontVal) return;
  document.documentElement.style.setProperty("--site-font", fontVal);
  document.body.style.fontFamily = fontVal;

  // อัปเดตตัวเลือกในแถบแอดมินให้ตรงกัน
  const sel = document.getElementById("admin-font-select");
  if (sel) sel.value = fontVal;
}

// 2. เมื่อแอดมินกดเปลี่ยนฟอนต์ในกล่องด้านล่าง -> เปลี่ยนทันที + บันทึกลงเครื่อง + ส่งขึ้น Google Sheets อัตโนมัติ
changeSiteFont = async function (fontVal) {
  if (!fontVal) return;
  applyFontDirectly(fontVal);

  // อัปเดตใน LocalStorage ทันที
  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};
  baseSettings.siteFont = fontVal;
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));

  // ส่งไปบันทึกลง Google Sheets แท็บ Settings ทันที (ไม่รอให้กดปุ่มบันทึกทั้งหมด)
  if (typeof GAS_WEB_APP_URL !== "undefined" && GAS_WEB_APP_URL) {
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({ action: "saveSettings", settings: baseSettings })
      });
    } catch (err) {
      console.error("Auto-save font error:", err);
    }
  }
};

// 3. บังคับดึงฟอนต์ล่าสุดจาก Google Sheets มาแสดงทับเสมอเมื่อโหลดหน้าเว็บ
const _strictFontApply = applySettingsToUI;
applySettingsToUI = function (data) {
  _strictFontApply(data);
  if (data && data.siteFont) {
    applyFontDirectly(data.siteFont);
  }
};

// โหลดฟอนต์ที่จำไว้ทันทีตั้งแต่เปิดหน้าเว็บ (ไม่ต้องรอโหลดชีตเสร็จ)
(function initInstantFont() {
  try {
    const raw = localStorage.getItem("pyrc_admin_settings");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.siteFont) applyFontDirectly(parsed.siteFont);
    }
  } catch (e) {}
})();


// =========================================================
// แก้ไขระบบฟอนต์ให้เปลี่ยนทันทีและจำค่าถาวร (ไม่รีเซ็ตเมื่อเข้าแอดมินใหม่)
// =========================================================

// 1. บังคับเปลี่ยนฟอนต์ทั้งหน้าเว็บทันที
applyFontDirectly = function (fontVal) {
  if (!fontVal) return;
  document.documentElement.style.setProperty("--site-font", fontVal);
  document.body.style.setProperty("font-family", fontVal, "important");

  const sel = document.getElementById("admin-font-select");
  if (sel && sel.value !== fontVal) {
    sel.value = fontVal;
  }
};

// 2. เมื่อกดเปลี่ยนฟอนต์ในแถบแอดมิน -> บันทึกลงเครื่องและส่งขึ้น Google Sheets ทันที
changeSiteFont = async function (fontVal) {
  if (!fontVal) return;
  applyFontDirectly(fontVal);

  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};
  baseSettings.siteFont = fontVal;
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));

  if (typeof GAS_WEB_APP_URL !== "undefined" && GAS_WEB_APP_URL) {
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({ action: "saveSettings", settings: baseSettings })
      });
    } catch (err) {
      console.error("Save font failed:", err);
    }
  }
};

// 3. ป้องกันการกดบันทึกส่วนอื่นแล้วทำค่าฟอนต์หาย
const _preserveFontSaveLive = saveAllLiveChanges;
saveAllLiveChanges = async function (silent = false) {
  const currentFont = document.getElementById("admin-font-select")?.value || document.documentElement.style.getPropertyValue("--site-font") || "'Kanit', sans-serif";
  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};
  baseSettings.siteFont = currentFont;
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));
  await _preserveFontSaveLive(silent);
};

// 4. เมื่อเปิดโหมดแอดมินใหม่ ให้ดึงค่าฟอนต์ที่เคยเลือกไว้มาแสดงในช่อง Select ให้ตรงกันเสมอ
const _preserveFontEnableAdmin = enableAdminLiveMode;
enableAdminLiveMode = function () {
  _preserveFontEnableAdmin();
  const raw = localStorage.getItem("pyrc_admin_settings");
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed.siteFont) applyFontDirectly(parsed.siteFont);
    } catch (e) {}
  }
};

// =========================================================
// ระบบทำงานร่วมกันหลายคน (Multi-Admin Safe Sync) & ป้องกันรูปหาย
// =========================================================

// 1. เพิ่มปุ่ม "🔄 ซิงก์ข้อมูลจากแอดมินคนอื่น" บนแถบเครื่องมือด้านล่าง
const _multiAdminEnable = enableAdminLiveMode;
enableAdminLiveMode = function () {
  _multiAdminEnable();
  const barRight = document.querySelector(".admin-bar-right");
  if (barRight && !document.getElementById("btn-sync-team")) {
    barRight.insertAdjacentHTML("afterbegin", `
      <button id="btn-sync-team" class="btn-bar-action" style="background:#00A6E0; color:#02182e;" onclick="syncFromTeam()" title="ดึงข้อมูลล่าสุดที่แอดมินคนอื่นเพิ่งแก้ไข">
        🔄 อัปเดตงานเพื่อน
      </button>
    `);
  }
};

async function syncFromTeam() {
  const btn = document.getElementById("btn-sync-team");
  if (btn) btn.textContent = "⏳ กำลังซิงก์...";
  await loadSavedAdminSettings();
  if (btn) btn.textContent = "🔄 อัปเดตงานเพื่อน";
  alert("✅ ดึงข้อมูลและรูปภาพล่าสุดจากระบบกลางเรียบร้อยแล้ว!");
}

// 2. ปรับฟังก์ชันบันทึกให้ส่งเฉพาะข้อมูลที่แก้ไข ไม่ส่งค่าว่างไปทับรูปภาพของเพื่อน
saveAllLiveChanges = async function (silent = false) {
  // ดึงข้อมูลล่าสุดจาก Google Sheets มาก่อน 1 รอบเพื่อรวมข้อมูลไม่ให้ทับของเพื่อน
  if (typeof GAS_WEB_APP_URL !== "undefined" && GAS_WEB_APP_URL) {
    try {
      const checkRes = await fetch(GAS_WEB_APP_URL);
      const checkData = await checkRes.json();
      if (checkData.status === "success" && checkData.settings) {
        // รวมข้อมูลสปอนเซอร์ มาสคอต และแบนเนอร์ที่มีในชีตเข้ากับของเครื่องนี้
        if (checkData.settings.customCategories && Object.keys(CUSTOM_CATEGORY_ASSETS).length === 0) {
          CUSTOM_CATEGORY_ASSETS = JSON.parse(checkData.settings.customCategories);
        }
        if (checkData.settings.customBanners && Object.keys(CUSTOM_BANNERS_DATA).length === 0) {
          CUSTOM_BANNERS_DATA = JSON.parse(checkData.settings.customBanners);
        }
      }
    } catch (e) {}
  }

  const liveTexts = {};
  document.querySelectorAll("[data-editable]").forEach(el => {
    liveTexts[el.getAttribute("data-editable")] = el.innerHTML;
  });

  const payloadSettings = {};
  if (Object.keys(liveTexts).length > 0) payloadSettings.liveTexts = JSON.stringify(liveTexts);

  const fontVal = document.getElementById("admin-font-select")?.value;
  if (fontVal) payloadSettings.siteFont = fontVal;

  const scaleVal = document.getElementById("admin-scale-range")?.value;
  if (scaleVal) payloadSettings.siteScale = scaleVal;

  const targetVal = document.getElementById("admin-countdown-target")?.value;
  if (targetVal) payloadSettings.target = targetVal;

  const statusVal = document.getElementById("admin-reg-status")?.value;
  if (statusVal) payloadSettings.status = statusVal;

  const regDateVal = document.getElementById("admin-reg-date-input")?.value.trim();
  if (regDateVal) payloadSettings.regDate = regDateVal;

  const announceVal = document.getElementById("admin-announcement-input")?.value.trim();
  if (announceVal !== undefined) payloadSettings.announce = announceVal;

  const bankVal = document.getElementById("admin-bank-info-input")?.value.trim();
  if (bankVal) payloadSettings.bankInfo = bankVal;

  // แนบข้อมูลรูปภาพเฉพาะเมื่อมีข้อมูลจริง
  if (SPONSORS_DATA && Object.keys(SPONSORS_DATA).length > 0) {
    payloadSettings.sponsors = JSON.stringify(SPONSORS_DATA);
  }
  if (CUSTOM_CATEGORY_ASSETS && Object.keys(CUSTOM_CATEGORY_ASSETS).length > 0) {
    payloadSettings.customCategories = JSON.stringify(CUSTOM_CATEGORY_ASSETS);
  }
  if (CUSTOM_BANNERS_DATA && Object.keys(CUSTOM_BANNERS_DATA).length > 0) {
    payloadSettings.customBanners = JSON.stringify(CUSTOM_BANNERS_DATA);
  }
  if (CUSTOM_ICONS_DATA && Object.keys(CUSTOM_ICONS_DATA).length > 0) {
    payloadSettings.customIcons = JSON.stringify(CUSTOM_ICONS_DATA);
  }
  if (Object.keys(CUSTOM_PREFIXES).length > 0) {
    payloadSettings.customPrefixes = JSON.stringify(CUSTOM_PREFIXES);
  }

  localStorage.setItem("pyrc_admin_settings", JSON.stringify(payloadSettings));

  if (typeof GAS_WEB_APP_URL !== "undefined" && GAS_WEB_APP_URL) {
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({ action: "saveSettings", settings: payloadSettings })
      });
      if (!silent) alert("✅ บันทึกและซิงก์ข้อมูลกับทีมแอดมินเรียบร้อยแล้ว!");
    } catch (err) {
      if (!silent) alert("⚠️ บันทึกไม่สำเร็จ: " + err.message);
    }
  }
};

// =========================================================
// ระบบกล่องเครื่องมือปรับแต่งข้อความเฉพาะจุด + ป้องกันสีเพี้ยนตอนวางข้อความ
// =========================================================
let activeEditableBlock = null;

// 1. เปิดกล่องเครื่องมือเมื่อแอดมินคลิกแก้ไขข้อความ และบังคับวางข้อความแบบ Plain Text (แก้ปัญหาสีเพี้ยน)
document.addEventListener("focusin", (e) => {
  if (!document.body.classList.contains("is-admin-mode")) return;
  const editable = e.target.closest("[data-editable]");
  if (editable) {
    activeEditableBlock = editable;
    const toolbar = document.getElementById("pyrc-text-toolbar");
    if (toolbar) toolbar.classList.remove("hidden");

    // อ่านค่าขนาดและสีปัจจุบันของกล่องนั้นมาโชว์ในแถบเครื่องมือ
    const comp = window.getComputedStyle(editable);
    const sizeInp = document.getElementById("tt-size");
    if (sizeInp) sizeInp.value = parseInt(comp.fontSize) || 16;
  }
});

// ป้องกันการก๊อปปี้ข้อความจากที่อื่นแล้วติดสีฟ้าอ่อนหรือพื้นหลังแปลกๆ มาด้วย
document.addEventListener("paste", (e) => {
  if (!document.body.classList.contains("is-admin-mode")) return;
  const editable = e.target.closest("[data-editable]");
  if (editable) {
    e.preventDefault();
    const plainText = (e.clipboardData || window.clipboardData).getData("text/plain");
    document.execCommand("insertText", false, plainText);
  }
});

// 2. ฟังก์ชันปรับรูปแบบข้อความ (ใช้ได้ทั้งแบบคลุมดำบางคำ และปรับทั้งกล่องข้อความ)
function applyTextFormat(type, val) {
  if (!activeEditableBlock) return;
  const sel = window.getSelection();
  const hasSelection = sel && sel.toString().length > 0 && activeEditableBlock.contains(sel.anchorNode);

  if (type === "clear") {
    // ล้างแท็กสีและสไตล์ที่เพี้ยนทั้งหมดออก ให้กลับเป็นข้อความสะอาดตามธีมของส่วนนั้น
    const cleanText = activeEditableBlock.innerText;
    activeEditableBlock.removeAttribute("style");
    activeEditableBlock.textContent = cleanText;
    return;
  }

  if (type === "bold") {
    if (hasSelection) {
      document.execCommand("bold", false, null);
    } else {
      const isBold = activeEditableBlock.style.fontWeight === "700";
      activeEditableBlock.style.setProperty("font-weight", isBold ? "400" : "700", "important");
    }
  } else if (type === "light") {
    activeEditableBlock.style.setProperty("font-weight", "300", "important");
    activeEditableBlock.querySelectorAll("b, strong").forEach(el => el.style.fontWeight = "300");
  } else if (type === "italic") {
    if (hasSelection) {
      document.execCommand("italic", false, null);
    } else {
      const isItalic = activeEditableBlock.style.fontStyle === "italic";
      activeEditableBlock.style.setProperty("font-style", isItalic ? "normal" : "italic", "important");
    }
  } else if (type === "color") {
    if (hasSelection) {
      document.execCommand("styleWithCSS", false, true);
      document.execCommand("foreColor", false, val);
    } else {
      activeEditableBlock.style.setProperty("color", val, "important");
      activeEditableBlock.querySelectorAll("*").forEach(el => el.style.setProperty("color", val, "important"));
    }
    const colorInp = document.getElementById("tt-color");
    if (colorInp) colorInp.value = val;
  } else if (type === "fontSize") {
    activeEditableBlock.style.setProperty("font-size", val, "important");
    activeEditableBlock.querySelectorAll("*").forEach(el => el.style.setProperty("font-size", val, "important"));
  } else if (type === "fontFamily") {
    if (val) {
      activeEditableBlock.style.setProperty("font-family", val, "important");
      activeEditableBlock.querySelectorAll("*").forEach(el => el.style.setProperty("font-family", val, "important"));
    } else {
      activeEditableBlock.style.removeProperty("font-family");
    }
  }
}

// 3. ฟังก์ชันใส่สโตก / ขอบตัวอักษร
function applyTextStroke() {
  if (!activeEditableBlock) return;
  const width = document.getElementById("tt-stroke-width")?.value || "0px";
  const color = document.getElementById("tt-stroke-color")?.value || "#00447D";
  if (width === "0px") {
    activeEditableBlock.style.removeProperty("-webkit-text-stroke");
  } else {
    activeEditableBlock.style.setProperty("-webkit-text-stroke", `${width} ${color}`, "important");
  }
}

// 4. บันทึกสไตล์เฉพาะจุด (inline style) ลง Google Sheets ด้วย
const _styleSaveLive = saveAllLiveChanges;
saveAllLiveChanges = async function (silent = false) {
  const liveStyles = {};
  document.querySelectorAll("[data-editable]").forEach(el => {
    const st = el.getAttribute("style");
    if (st) liveStyles[el.getAttribute("data-editable")] = st;
  });

  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};
  baseSettings.liveStyles = JSON.stringify(liveStyles);
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));

  await _styleSaveLive(silent);
};

const _styleApplySettings = applySettingsToUI;
applySettingsToUI = function (data) {
  _styleApplySettings(data);
  if (data && data.liveStyles) {
    try {
      const styles = typeof data.liveStyles === "string" ? JSON.parse(data.liveStyles) : data.liveStyles;
      Object.keys(styles).forEach(key => {
        const el = document.querySelector(`[data-editable="${key}"]`);
        if (el && styles[key]) el.setAttribute("style", styles[key]);
      });
    } catch (e) {}
  }
};

// =========================================================
// แก้ไขกล่องเครื่องมือให้เลือกฟอนต์, ปรับขนาด และใส่เส้นขอบตัวอักษรได้ 100%
// =========================================================

// 1. ป้องกันการคลิกปุ่มในแถบเครื่องมือแล้วเสียโฟกัส แต่เปิดให้คลิก <select> และ <input> ได้ปกติ
const _toolbarEl = document.getElementById("pyrc-text-toolbar");
if (_toolbarEl) {
  _toolbarEl.addEventListener("mousedown", (e) => {
    const tag = e.target.tagName.toLowerCase();
    if (tag !== "select" && tag !== "option" && tag !== "input") {
      e.preventDefault(); // ป้องกันเฉพาะตอนกดปุ่ม B, L, I, สี, ล้างสี
    }
  });
}

// 2. อัปเดตค่าในแถบเครื่องมือ (ฟอนต์, ขนาด, ขอบ) ให้ตรงกับกล่องข้อความที่กำลังคลิก
document.addEventListener("focusin", (e) => {
  if (!document.body.classList.contains("is-admin-mode")) return;
  const editable = e.target.closest("[data-editable]");
  if (editable) {
    activeEditableBlock = editable;
    const comp = window.getComputedStyle(editable);

    const sizeInp = document.getElementById("tt-size");
    if (sizeInp) sizeInp.value = Math.round(parseFloat(comp.fontSize)) || 16;

    const fontSel = document.getElementById("tt-font");
    if (fontSel) {
      const inlineFont = editable.style.fontFamily;
      fontSel.value = inlineFont || "";
    }
  }
});

// 3. เขียนทับ applyTextFormat ให้บังคับเปลี่ยนฟอนต์และขนาดได้อย่างเด็ดขาด
applyTextFormat = function (type, val) {
  if (!activeEditableBlock) return;
  const sel = window.getSelection();
  const hasSelection = sel && sel.toString().length > 0 && activeEditableBlock.contains(sel.anchorNode);

  if (type === "clear") {
    const cleanText = activeEditableBlock.innerText;
    activeEditableBlock.removeAttribute("style");
    activeEditableBlock.textContent = cleanText;
    if (document.getElementById("tt-font")) document.getElementById("tt-font").value = "";
    if (document.getElementById("tt-stroke-width")) document.getElementById("tt-stroke-width").value = "0px";
    return;
  }

  if (type === "bold") {
    if (hasSelection) {
      document.execCommand("bold", false, null);
    } else {
      const isBold = activeEditableBlock.style.fontWeight === "700";
      activeEditableBlock.style.setProperty("font-weight", isBold ? "400" : "700", "important");
    }
  } else if (type === "light") {
    activeEditableBlock.style.setProperty("font-weight", "300", "important");
    activeEditableBlock.querySelectorAll("b, strong").forEach(el => el.style.setProperty("font-weight", "300", "important"));
  } else if (type === "italic") {
    if (hasSelection) {
      document.execCommand("italic", false, null);
    } else {
      const isItalic = activeEditableBlock.style.fontStyle === "italic";
      activeEditableBlock.style.setProperty("font-style", isItalic ? "normal" : "italic", "important");
    }
  } else if (type === "color") {
    if (hasSelection) {
      document.execCommand("styleWithCSS", false, true);
      document.execCommand("foreColor", false, val);
    } else {
      activeEditableBlock.style.setProperty("color", val, "important");
      activeEditableBlock.querySelectorAll("*").forEach(el => el.style.setProperty("color", val, "important"));
    }
    const colorInp = document.getElementById("tt-color");
    if (colorInp) colorInp.value = val;
  } else if (type === "fontSize") {
    const numSize = parseInt(val);
    if (!isNaN(numSize) && numSize >= 8 && numSize <= 120) {
      const pxVal = numSize + "px";
      activeEditableBlock.style.setProperty("font-size", pxVal, "important");
      activeEditableBlock.querySelectorAll("*").forEach(el => el.style.setProperty("font-size", pxVal, "important"));
    }
  } else if (type === "fontFamily") {
    if (val) {
      activeEditableBlock.style.setProperty("font-family", val, "important");
      activeEditableBlock.querySelectorAll("*").forEach(el => el.style.setProperty("font-family", val, "important"));
    } else {
      activeEditableBlock.style.removeProperty("font-family");
      activeEditableBlock.querySelectorAll("*").forEach(el => el.style.removeProperty("font-family"));
    }
  }
};

// 4. เขียนทับ applyTextStroke ให้แสดงเส้นขอบตัวอักษรคมชัด
applyTextStroke = function () {
  if (!activeEditableBlock) return;
  const width = document.getElementById("tt-stroke-width")?.value || "0px";
  const color = document.getElementById("tt-stroke-color")?.value || "#00447D";

  if (width === "0px") {
    activeEditableBlock.style.removeProperty("-webkit-text-stroke");
    activeEditableBlock.querySelectorAll("*").forEach(el => el.style.removeProperty("-webkit-text-stroke"));
  } else {
    const strokeRule = `${width} ${color}`;
    activeEditableBlock.style.setProperty("-webkit-text-stroke", strokeRule, "important");
    activeEditableBlock.style.setProperty("paint-order", "stroke fill", "important");
    activeEditableBlock.querySelectorAll("*").forEach(el => {
      el.style.setProperty("-webkit-text-stroke", strokeRule, "important");
      el.style.setProperty("paint-order", "stroke fill", "important");
    });
  }
};

// =========================================================
// แก้ปัญหา Failed to fetch + ระบบล็อกจุดแก้ไข & อัปเดตเรียลไทม์ทุก 6 วินาที
// =========================================================
const MY_ADMIN_SESSION_ID = "admin_" + Math.random().toString(36).substring(2, 8);
let realtimeSyncTimer = null;

// 1. ฟังก์ชันส่งคำสั่งจองล็อก / ปลดล็อกจุดแก้ไขไปยัง Google Sheets
async function sendFieldLock(lockAction, fieldKey = "") {
  if (!GAS_WEB_APP_URL || !document.body.classList.contains("is-admin-mode")) return;
  try {
    await fetch(GAS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // ป้องกัน CORS Failed to fetch
      body: JSON.stringify({
        action: "updateLock",
        lockAction: lockAction,
        fieldKey: fieldKey,
        adminId: MY_ADMIN_SESSION_ID
      })
    });
  } catch (e) {}
}

// จองล็อกทันทีเมื่อแอดมินคลิกเข้าไปพิมพ์ข้อความ
document.addEventListener("focusin", (e) => {
  if (!document.body.classList.contains("is-admin-mode")) return;
  const editable = e.target.closest("[data-editable]");
  if (editable && !editable.classList.contains("pyrc-locked-by-peer")) {
    const key = editable.getAttribute("data-editable");
    sendFieldLock("lock", key);
  }
});

// ปลดล็อกและบันทึกข้อความนั้นทันทีเมื่อคลิกออกจากกล่องข้อความ
document.addEventListener("focusout", (e) => {
  if (!document.body.classList.contains("is-admin-mode")) return;
  const editable = e.target.closest("[data-editable]");
  if (editable) {
    sendFieldLock("unlock");
    saveAllLiveChanges(true); // บันทึกข้อความที่เพิ่งแก้ขึ้นระบบกลางอัตโนมัติ
  }
});

// 2. แสดงกรอบทึบห้ามแก้ไขบนจุดที่เพื่อนแอดมินคนอื่นกำลังทำอยู่
function renderPeerLocks(activeLocks) {
  document.querySelectorAll("[data-editable]").forEach(el => {
    const key = el.getAttribute("data-editable");
    const lockInfo = activeLocks ? activeLocks[key] : null;
    if (lockInfo && lockInfo.adminId !== MY_ADMIN_SESSION_ID) {
      el.classList.add("pyrc-locked-by-peer");
      el.removeAttribute("contenteditable");
    } else {
      el.classList.remove("pyrc-locked-by-peer");
      if (document.body.classList.contains("is-admin-mode")) {
        el.setAttribute("contenteditable", "true");
      }
    }
  });
}

// 3. ระบบดึงข้อมูลอัปเดตจากทีมแอดมินอัตโนมัติทุก 6 วินาที (Real-time Auto-Sync)
function startRealtimeAdminSync() {
  if (realtimeSyncTimer) clearInterval(realtimeSyncTimer);
  realtimeSyncTimer = setInterval(async () => {
    if (!GAS_WEB_APP_URL || !document.body.classList.contains("is-admin-mode")) return;
    try {
      const res = await fetch(GAS_WEB_APP_URL + "?t=" + Date.now());
      const result = await res.json();
      if (result.status === "success" && result.settings) {
        // อัปเดตสถานะการล็อกของเพื่อน
        if (result.settings.activeLocks) {
          const locks = typeof result.settings.activeLocks === "string"
            ? JSON.parse(result.settings.activeLocks)
            : result.settings.activeLocks;
          renderPeerLocks(locks);
        }
        // อัปเดตข้อความของจุดที่ "เราไม่ได้กำลังพิมพ์อยู่" ให้ตรงกับเพื่อนแบบเรียลไทม์
        if (result.settings.liveTexts) {
          const texts = typeof result.settings.liveTexts === "string"
            ? JSON.parse(result.settings.liveTexts)
            : result.settings.liveTexts;
          Object.keys(texts).forEach(key => {
            const el = document.querySelector(`[data-editable="${key}"]`);
            if (el && document.activeElement !== el && el.innerHTML !== texts[key]) {
              el.innerHTML = texts[key];
            }
          });
        }
      }
    } catch (e) {}
  }, 6000);
}

// 4. แก้ไขฟังก์ชันบันทึก saveAllLiveChanges ให้ไม่เกิด Failed to fetch (แยกส่งขนาดพอดี)
saveAllLiveChanges = async function (silent = false) {
  if (!GAS_WEB_APP_URL) return;

  const liveTexts = {};
  document.querySelectorAll("[data-editable]").forEach(el => {
    if (!el.classList.contains("pyrc-locked-by-peer")) {
      liveTexts[el.getAttribute("data-editable")] = el.innerHTML;
    }
  });

  const liveStyles = {};
  document.querySelectorAll("[data-editable]").forEach(el => {
    const st = el.getAttribute("style");
    if (st) liveStyles[el.getAttribute("data-editable")] = st;
  });

  const payloadSettings = {
    liveTexts: JSON.stringify(liveTexts),
    liveStyles: JSON.stringify(liveStyles)
  };

  const fontVal = document.getElementById("admin-font-select")?.value;
  if (fontVal) payloadSettings.siteFont = fontVal;

  const scaleVal = document.getElementById("admin-scale-range")?.value;
  if (scaleVal) payloadSettings.siteScale = scaleVal;

  const targetVal = document.getElementById("admin-countdown-target")?.value;
  if (targetVal) payloadSettings.target = targetVal;

  const statusVal = document.getElementById("admin-reg-status")?.value;
  if (statusVal) payloadSettings.status = statusVal;

  const regDateVal = document.getElementById("admin-reg-date-input")?.value.trim();
  if (regDateVal) payloadSettings.regDate = regDateVal;

  const announceVal = document.getElementById("admin-announcement-input")?.value.trim();
  if (announceVal !== undefined) payloadSettings.announce = announceVal;

  const bankVal = document.getElementById("admin-bank-info-input")?.value.trim();
  if (bankVal) payloadSettings.bankInfo = bankVal;

  if (SPONSORS_DATA && Object.keys(SPONSORS_DATA).length > 0) {
    payloadSettings.sponsors = JSON.stringify(SPONSORS_DATA);
  }
  if (CUSTOM_CATEGORY_ASSETS && Object.keys(CUSTOM_CATEGORY_ASSETS).length > 0) {
    payloadSettings.customCategories = JSON.stringify(CUSTOM_CATEGORY_ASSETS);
  }
  if (CUSTOM_BANNERS_DATA && Object.keys(CUSTOM_BANNERS_DATA).length > 0) {
    payloadSettings.customBanners = JSON.stringify(CUSTOM_BANNERS_DATA);
  }
  if (CUSTOM_ICONS_DATA && Object.keys(CUSTOM_ICONS_DATA).length > 0) {
    payloadSettings.customIcons = JSON.stringify(CUSTOM_ICONS_DATA);
  }
  if (Object.keys(CUSTOM_PREFIXES).length > 0) {
    payloadSettings.customPrefixes = JSON.stringify(CUSTOM_PREFIXES);
  }

  localStorage.setItem("pyrc_admin_settings", JSON.stringify(payloadSettings));

  try {
    const res = await fetch(GAS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // แก้ปัญหา Failed to fetch บน GitHub Pages
      body: JSON.stringify({ action: "saveSettings", settings: payloadSettings })
    });
    const result = await res.json();
    if (result.status === "success") {
      await sendFieldLock("unlock");
      if (!silent) alert("✅ บันทึกและซิงก์ข้อมูลกับทีมแอดมินเรียบร้อยแล้ว!");
    } else if (!silent) {
      alert("⚠️ ระบบแจ้งเตือน: " + (result.message || "ไม่สามารถบันทึกได้"));
    }
  } catch (err) {
    if (!silent) alert("⚠️ บันทึกไม่สำเร็จ: " + err.message);
  }
};

// เปิดระบบซิงก์เรียลไทม์ทันทีที่เข้าโหมดแอดมิน และปลดล็อกเมื่อออก
const _rtEnableAdmin = enableAdminLiveMode;
enableAdminLiveMode = function () {
  _rtEnableAdmin();
  startRealtimeAdminSync();
};

const _rtDisableAdmin = disableAdminLiveMode;
disableAdminLiveMode = function () {
  sendFieldLock("unlock");
  if (realtimeSyncTimer) clearInterval(realtimeSyncTimer);
  _rtDisableAdmin();
};


// =========================================================
// แก้ไขเด็ดขาด: ระบบเปลี่ยนฟอนต์สลับไปมาได้ทุกฟอนต์ & จำค่าถาวรไม่ย้อนกลับ
// =========================================================
let ACTIVE_GLOBAL_FONT = "'Kanit', sans-serif";

// 1. บังคับเปลี่ยนฟอนต์ทั้งเว็บอย่างแท้จริง (อัปเดตทั้ง CSS Variable และตัวแปรจำค่า)
function setGlobalFontEverywhere(fontVal) {
  if (!fontVal) return;
  ACTIVE_GLOBAL_FONT = fontVal;
  document.documentElement.style.setProperty("--site-font", fontVal);
  document.body.style.setProperty("font-family", fontVal, "important");

  const sel = document.getElementById("admin-font-select");
  if (sel) sel.value = fontVal;
}

// 2. เมื่อแอดมินเลือกฟอนต์ใหม่ในแถบด้านล่าง -> เปลี่ยนทันที + ส่งบันทึกลง Google Sheets ทันที
changeSiteFont = async function (fontVal) {
  if (!fontVal) return;
  setGlobalFontEverywhere(fontVal);

  // บันทึกลง LocalStorage ทันที
  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};
  baseSettings.siteFont = fontVal;
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));

  // ส่งไปอัปเดตคีย์ siteFont ใน Google Sheets ทันที
  if (typeof GAS_WEB_APP_URL !== "undefined" && GAS_WEB_APP_URL) {
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "saveSettings",
          settings: { siteFont: fontVal }
        })
      });
    } catch (e) {
      console.error("Save font error:", e);
    }
  }
};

// 3. ป้องกันการกดบันทึกส่วนอื่นหรือการซิงก์มาทับฟอนต์ที่เพิ่งเปลี่ยน
const _lockFontSaveLive = saveAllLiveChanges;
saveAllLiveChanges = async function (silent = false) {
  const currentFont = document.getElementById("admin-font-select")?.value || ACTIVE_GLOBAL_FONT;
  setGlobalFontEverywhere(currentFont);
  await _lockFontSaveLive(silent);
};

const _lockFontApply = applySettingsToUI;
applySettingsToUI = function (data) {
  _lockFontApply(data);
  if (data && data.siteFont) {
    setGlobalFontEverywhere(data.siteFont);
  }
};

// 4. เปิดสิทธิ์แก้ข้อความในหน้ารางวัล (AWARDS) ให้แอดมินคลิกแก้สดได้ด้วย
const _awardSelectors = [".award-list li", ".medal-card h4", ".medal-card p"];
const _prevEnableAward = enableAdminLiveMode;
enableAdminLiveMode = function () {
  _prevEnableAward();
  _awardSelectors.forEach((sel, i) => {
    document.querySelectorAll(sel).forEach((el, j) => {
      el.setAttribute("contenteditable", "true");
      el.setAttribute("data-editable", `award_v4_${i}_${j}`);
    });
  });
};

const _prevApplyAward = applySettingsToUI;
applySettingsToUI = function (data) {
  _prevApplyAward(data);
  if (data && data.liveTexts) {
    try {
      const texts = typeof data.liveTexts === "string" ? JSON.parse(data.liveTexts) : data.liveTexts;
      _awardSelectors.forEach((sel, i) => {
        document.querySelectorAll(sel).forEach((el, j) => {
          const key = `award_v4_${i}_${j}`;
          if (texts[key] !== undefined) el.innerHTML = texts[key];
        });
      });
    } catch (e) {}
  }
};

// =========================================================
// แก้ไขตัวการ Google Sheets ตัดเครื่องหมาย ' ตัวแรกของชื่อฟอนต์ทิ้ง
// =========================================================

// 1. ฟังก์ชันซ่อมชื่อฟอนต์ที่โดน Google Sheets ตัดเครื่องหมาย ' ตัวแรกทิ้งให้อัตโนมัติ
function sanitizeFontName(rawFont) {
  if (!rawFont) return "'Kanit', sans-serif";
  let f = String(rawFont).trim();
  // กรณีโดนชีตตัด ' ตัวหน้าทิ้งจนกลายเป็น Athiti', sans-serif -> เติม ' กลับคืนให้ครบคู่
  if (!f.startsWith("'") && f.includes("',")) {
    f = "'" + f;
  }
  return f;
}

// 2. เขียนทับฟังก์ชันเปลี่ยนฟอนต์ให้ซ่อมชื่อฟอนต์ก่อนใช้งานและก่อนส่งเข้าชีตเสมอ
setGlobalFontEverywhere = function (fontVal) {
  const cleanFont = sanitizeFontName(fontVal);
  ACTIVE_GLOBAL_FONT = cleanFont;
  document.documentElement.style.setProperty("--site-font", cleanFont);
  document.body.style.setProperty("font-family", cleanFont, "important");

  const sel = document.getElementById("admin-font-select");
  if (sel) sel.value = cleanFont;
};

// 3. ตอนโหลดข้อมูลจาก Google Sheets ให้ซ่อมชื่อฟอนต์ก่อนนำมาแสดงผลเสมอ
const _repairFontApply = applySettingsToUI;
applySettingsToUI = function (data) {
  if (data && data.siteFont) {
    data.siteFont = sanitizeFontName(data.siteFont);
  }
  _repairFontApply(data);
};

// 4. ซ่อมค่าที่ค้างอยู่ใน LocalStorage ของเครื่องทันที
try {
  const raw = localStorage.getItem("pyrc_admin_settings");
  if (raw) {
    const parsed = JSON.parse(raw);
    if (parsed.siteFont) {
      parsed.siteFont = sanitizeFontName(parsed.siteFont);
      localStorage.setItem("pyrc_admin_settings", JSON.stringify(parsed));
      setGlobalFontEverywhere(parsed.siteFont);
    }
  }
} catch (e) {}


// =========================================================
// ระบบปรับขนาดรูปภาพทุกตัว (30% - 200%) & ฝังลิงก์เว็บไซต์สปอนเซอร์
// =========================================================
let CUSTOM_IMAGE_SCALES = {}; // เก็บค่าขนาด (%) ของรูปภาพแต่ละตัว
let selectedResizableImg = null;
let selectedResizableKey = "";

// 1. สร้างกล่องเครื่องมือปรับขนาดรูปภาพลอยด้านบน (แสดงเมื่อแอดมินคลิกที่รูปภาพ)
function ensureImageResizerToolbar() {
  if (document.getElementById("pyrc-img-resizer-bar")) return;
  document.body.insertAdjacentHTML("beforeend", `
    <div id="pyrc-img-resizer-bar" class="pyrc-img-resizer-bar hidden">
      <span style="color:#39C6F4; font-weight:700;">🖼️ ปรับขนาดภาพ:</span>
      <input type="range" id="img-scale-slider" min="30" max="200" value="100" oninput="applySelectedImgScale(this.value)">
      <span id="img-scale-label" style="min-width:44px; font-weight:700;">100%</span>
      <button type="button" class="tt-btn" onclick="applySelectedImgScale(100)" title="รีเซ็ตขนาดเดิม">100%</button>
      <button type="button" class="tt-btn" onclick="closeImageResizerBar()" title="ปิดแถบปรับขนาด">✕</button>
    </div>
  `);
}

function closeImageResizerBar() {
  const bar = document.getElementById("pyrc-img-resizer-bar");
  if (bar) bar.classList.add("hidden");
  if (selectedResizableImg) selectedResizableImg.classList.remove("pyrc-resizable-active");
  selectedResizableImg = null;
  selectedResizableKey = "";
}

// ระบุรหัสเฉพาะของรูปภาพแต่ละตัวในเว็บ
function getUniqueImageKey(img) {
  if (!img) return "";
  if (img.id) return "id_" + img.id;
  if (img.classList.contains("hero-logo-img")) return "cls_hero_logo";
  if (img.closest("#brand-logo")) return "cls_brand_logo";
  if (img.closest(".about-venue-logo")) return "cls_payap_logo";
  if (img.dataset.spKey) return img.dataset.spKey;
  return "";
}

// ดักจับการคลิกที่รูปภาพขณะอยู่ในโหมดแอดมิน เพื่อเปิดแถบปรับขนาดทันที
document.addEventListener("click", (e) => {
  if (!document.body.classList.contains("is-admin-mode")) return;
  const img = e.target.closest("img");
  // ยกเว้นภาพแบนเนอร์เต็มจอที่ไม่ต้องย่อขยาย
  if (!img || img.classList.contains("hero-banner-bg-img")) return;

  const key = getUniqueImageKey(img);
  if (!key) return;

  // ป้องกันการเด้งเปิดหน้าต่างกติกาหรือเปิดลิงก์สปอนเซอร์ตอนกำลังคลิกปรับขนาดรูปในโหมดแอดมิน
  if (img.closest(".category-card") || img.closest(".sponsor-item-wrap")) {
    e.preventDefault();
    e.stopPropagation();
  }

  ensureImageResizerToolbar();
  if (selectedResizableImg) selectedResizableImg.classList.remove("pyrc-resizable-active");

  selectedResizableImg = img;
  selectedResizableKey = key;
  img.classList.add("pyrc-resizable-active");

  const currentPct = CUSTOM_IMAGE_SCALES[key] || 100;
  document.getElementById("img-scale-slider").value = currentPct;
  document.getElementById("img-scale-label").textContent = currentPct + "%";
  document.getElementById("pyrc-img-resizer-bar").classList.remove("hidden");
}, true);

// ปรับขนาดภาพทันทีที่เลื่อนแถบ + บันทึกลงระบบ
function applySelectedImgScale(val) {
  const pct = Number(val) || 100;
  const slider = document.getElementById("img-scale-slider");
  const label = document.getElementById("img-scale-label");
  if (slider) slider.value = pct;
  if (label) label.textContent = pct + "%";

  if (selectedResizableImg && selectedResizableKey) {
    CUSTOM_IMAGE_SCALES[selectedResizableKey] = pct;
    applyScaleStyleToImage(selectedResizableImg, pct);
  }
}

function applyScaleStyleToImage(img, pct) {
  if (!img) return;
  if (!pct || Number(pct) === 100) {
    img.style.removeProperty("transform");
    img.style.removeProperty("zoom");
  } else {
    // ใช้ zoom เพื่อปรับขนาดจริงโดยไม่ทับเอฟเฟกต์ลอยตัว (floatAnim) และไม่ล้นกรอบ
    img.style.setProperty("zoom", (pct / 100).toFixed(2), "important");
  }
}

function applyAllSavedImageScales() {
  document.querySelectorAll("img").forEach(img => {
    const key = getUniqueImageKey(img);
    if (key && CUSTOM_IMAGE_SCALES[key]) {
      applyScaleStyleToImage(img, CUSTOM_IMAGE_SCALES[key]);
    }
  });
}

// 2. อัปเกรดสปอนเซอร์ให้ฝังลิงก์เว็บไซต์ได้ (ปุ่ม 🔗 สำหรับแอดมิน / คลิกเปิดเว็บสำหรับคนทั่วไป)
function editSponsorLink(tier, index) {
  const sp = SPONSORS_DATA[tier]?.[index];
  if (!sp) return;
  const currentUrl = sp.link || "";
  const newUrl = prompt(`🔗 ใส่ลิงก์เว็บไซต์หรือเพจของสปอนเซอร์ "${sp.name}"\n(เว้นว่างหากต้องการลบลิงก์ออก):`, currentUrl);
  if (newUrl === null) return; // กดยกเลิก

  const trimmed = newUrl.trim();
  if (trimmed && !trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
    sp.link = "https://" + trimmed;
  } else {
    sp.link = trimmed;
  }

  renderAllSponsors();
  saveAllLiveChanges(true);
  alert(sp.link ? `✅ ฝังลิงก์เว็บไซต์ให้ "${sp.name}" เรียบร้อยแล้ว!` : "🗑️ ลบลิงก์เว็บไซต์ออกแล้ว");
}

// เขียนทับ renderAllSponsors เพื่อแสดงปุ่ม 🔗 และครอบลิงก์เมื่อมี URL
renderAllSponsors = function () {
  const tiers = [
    { key: "premium-gold", label: "PREMIUM GOLD" },
    { key: "premium", label: "PREMIUM" },
    { key: "gold", label: "GOLD" },
    { key: "silver", label: "SILVER" }
  ];

  tiers.forEach(t => {
    const grid = document.getElementById("sponsor-" + t.key);
    if (!grid) return;
    const list = SPONSORS_DATA[t.key] || [];

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="sponsor-tier-box">
          <p class="sponsor-empty-text">ยังไม่มีผู้สนับสนุน</p>
          <label class="admin-only-ctrl btn-add-sponsor-circle" title="เพิ่มสปอนเซอร์ในระดับ ${t.label}">
            + <input type="file" accept="image/*" hidden onchange="addSponsorDirect(this, '${t.key}')">
          </label>
        </div>
      `;
    } else {
      const itemsHtml = list.map((sp, idx) => {
        const spKey = `sp_${t.key}_${idx}`;
        const hasLink = sp.link && sp.link.startsWith("http");
        const imgTag = `<img data-sp-key="${spKey}" src="${sp.url}" alt="${sp.name}">`;
        const contentHtml = hasLink
          ? `<a href="${sp.link}" target="_blank" rel="noopener noreferrer" class="sponsor-web-link" title="เยี่ยมชมเว็บไซต์ ${sp.name}">${imgTag}</a>`
          : imgTag;

        return `
          <div class="sponsor-item-wrap">
            <button type="button" class="admin-only-ctrl btn-link-sponsor ${hasLink ? "has-link" : ""}" onclick="event.stopPropagation(); editSponsorLink('${t.key}', ${idx})" title="${hasLink ? "แก้ไขลิงก์: " + sp.link : "ฝังลิงก์เว็บไซต์สปอนเซอร์"}">🔗</button>
            <button type="button" class="admin-only-ctrl btn-del-sponsor" onclick="event.stopPropagation(); removeSponsor('${t.key}', ${idx})" title="ลบสปอนเซอร์นี้">-</button>
            <div class="sponsor-circle" title="${sp.name}">
              ${contentHtml}
            </div>
          </div>
        `;
      }).join("");

      grid.innerHTML = `
        <div class="sponsor-tier-box">
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:20px; align-items:center;">
            ${itemsHtml}
            <label class="admin-only-ctrl btn-add-sponsor-circle" title="เพิ่มสปอนเซอร์ในระดับ ${t.label}">
              + <input type="file" accept="image/*" hidden onchange="addSponsorDirect(this, '${t.key}')">
            </label>
          </div>
        </div>
      `;
    }
  });

  applyAllSavedImageScales();
};

// คงขนาดภาพมาสคอตไว้เสมอเมื่อมีการวาดการ์ดกติกาใหม่
const _scaleRenderCat = renderCategories;
renderCategories = function () {
  _scaleRenderCat();
  applyAllSavedImageScales();
};

// ปิดแถบปรับขนาดรูปเมื่อออกจากโหมดแอดมิน
const _scaleDisableAdmin = disableAdminLiveMode;
disableAdminLiveMode = function () {
  closeImageResizerBar();
  _scaleDisableAdmin();
};

// 3. เชื่อมการบันทึกและโหลดค่าขนาดรูปภาพทั้งหมดกับ Google Sheets
const _imgScaleSaveLive = saveAllLiveChanges;
saveAllLiveChanges = async function (silent = false) {
  const existingRaw = localStorage.getItem("pyrc_admin_settings");
  const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};
  baseSettings.customImageScales = JSON.stringify(CUSTOM_IMAGE_SCALES);
  localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));
  await _imgScaleSaveLive(silent);
};

const _imgScaleApplySettings = applySettingsToUI;
applySettingsToUI = function (data) {
  _imgScaleApplySettings(data);
  if (data && data.customImageScales) {
    try {
      CUSTOM_IMAGE_SCALES = typeof data.customImageScales === "string"
        ? JSON.parse(data.customImageScales)
        : data.customImageScales;
    } catch (e) {}
  }
  applyAllSavedImageScales();
};

// =========================================================
// แก้ไขภาพแบนเนอร์ส่วนบน (ABOUT & CATEGORIES) ให้แสดงผลและบันทึก 100%
// =========================================================

// 1. ฟังก์ชันสั่งแสดงภาพแบนเนอร์และซ่อนพื้นหลังสีทึบทับ
function showBannerImageOnScreen(imgId, imgUrl) {
  const imgEl = document.getElementById(imgId);
  if (imgEl && imgUrl) {
    imgEl.src = imgUrl;
    imgEl.style.setProperty("display", "block", "important");
    imgEl.removeAttribute("onerror");
  }
}

// 2. เขียนทับ changeSectionBanner ให้เปิดแสดงผลภาพทันที + บังคับส่งลง Google Sheets ทันที
changeSectionBanner = async function (input, bannerKey, imgElementId) {
  if (!input.files || !input.files[0]) return;
  try {
    // บีบอัดภาพแนวยาวให้กว้างสูงสุด 950px เพื่อไม่ให้เกินลิมิต 50,000 ตัวอักษรของ Google Sheets
    const embeddedUrl = await createEmbeddableLogo(input.files[0], 950);

    if (bannerKey === "qrLineImg") {
      CUSTOM_BANNERS_DATA[bannerKey] = embeddedUrl;
      const lineImg = document.querySelector("#thankyou-modal .qr-image-box img");
      if (lineImg) {
        lineImg.src = embeddedUrl;
        lineImg.style.display = "inline-block";
        if (lineImg.nextElementSibling) lineImg.nextElementSibling.style.display = "none";
      }
    } else {
      CUSTOM_BANNERS_DATA[bannerKey] = embeddedUrl;
      showBannerImageOnScreen(imgElementId, embeddedUrl);
    }

    // บันทึกลง LocalStorage และส่งตรงขึ้น Google Sheets แท็บ Settings ทันที
    const existingRaw = localStorage.getItem("pyrc_admin_settings");
    const baseSettings = existingRaw ? JSON.parse(existingRaw) : {};
    baseSettings.customBanners = JSON.stringify(CUSTOM_BANNERS_DATA);
    localStorage.setItem("pyrc_admin_settings", JSON.stringify(baseSettings));

    if (typeof GAS_WEB_APP_URL !== "undefined" && GAS_WEB_APP_URL) {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "saveSettings",
          settings: { customBanners: JSON.stringify(CUSTOM_BANNERS_DATA) }
        })
      });
    }

    alert("✅ เปลี่ยนและบันทึกภาพแบนเนอร์เรียบร้อยแล้ว!");
  } catch (err) {
    alert("⚠️ เปลี่ยนภาพแบนเนอร์ไม่สำเร็จ: " + err.message);
  }
  input.value = "";
};

// 3. ตอนโหลดหน้าเว็บ ให้ดึงภาพแบนเนอร์ล่าสุดมาสั่งแสดงผลทันที
const _fixBannerApply = applySettingsToUI;
applySettingsToUI = function (data) {
  _fixBannerApply(data);
  if (data && data.customBanners) {
    try {
      CUSTOM_BANNERS_DATA = typeof data.customBanners === "string"
        ? JSON.parse(data.customBanners)
        : data.customBanners;

      if (CUSTOM_BANNERS_DATA.bannerAbout) {
        showBannerImageOnScreen("img-banner-about", CUSTOM_BANNERS_DATA.bannerAbout);
      }
      if (CUSTOM_BANNERS_DATA.bannerCategories) {
        showBannerImageOnScreen("img-banner-categories", CUSTOM_BANNERS_DATA.bannerCategories);
      }
    } catch (e) {
      console.error("Load banner error:", e);
    }
  }
};

// =========================================================
// แก้ไขระบบปรับขนาดรูปภาพ: คลิกที่ตัวรูป = ปรับขนาด | คลิกป้าย 📷 เปลี่ยนรูป = อัปโหลดใหม่
// =========================================================

// 1. ปิดการเด้งเลือกไฟล์เวลาคลิกที่ตัวรูปถ้วย/เหรียญ (ให้คลิกที่ป้าย 📷 เปลี่ยนรูป ด้านล่างแทน)
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".award-upload-slot").forEach(slot => {
    const origClick = slot.getAttribute("onclick");
    if (origClick) {
      slot.removeAttribute("onclick"); // ถอดคำสั่งเปิดเลือกไฟล์ออกจากตัวรูป
      const match = origClick.match(/'([^']+)'/);
      if (match && match[1]) {
        const iconKey = match[1];
        // สร้างปุ่มกดเปลี่ยนรูปแยกต่างหากใต้รูปภาพ
        slot.insertAdjacentHTML("afterend", `
          <div class="admin-only-ctrl" style="margin-top:6px; justify-content:center;">
            <button type="button" class="btn-change-img-overlay" onclick="triggerCustomIconUpload('${iconKey}')">
              📷 เปลี่ยนรูป
            </button>
          </div>
        `);
      }
    }
  });
});

// 2. อัปเกรดระบบปรับขนาดภาพให้ทำงานกับรูปทุกตัว (รวมถึงถ้วยรางวัล เหรียญ และไอคอน)
applyScaleStyleToImage = function (img, pct) {
  if (!img) return;
  const numPct = Number(pct) || 100;
  if (numPct === 100) {
    img.removeAttribute("data-custom-scaled");
    img.style.removeProperty("width");
    img.style.removeProperty("height");
    img.style.removeProperty("zoom");
  } else {
    img.setAttribute("data-custom-scaled", "true");
    // คำนวณความกว้างใหม่จากขนาดพื้นฐานของรูปนั้นๆ (ค่าเริ่มต้นฐาน 110px สำหรับถ้วย/เหรียญ หรือขนาดจริงของรูป)
    if (!img.dataset.baseWidth) {
      const rect = img.getBoundingClientRect();
      img.dataset.baseWidth = rect.width > 20 ? Math.round(rect.width) : 110;
    }
    const newWidth = Math.round(Number(img.dataset.baseWidth) * (numPct / 100));
    img.style.setProperty("width", newWidth + "px", "important");
    img.style.setProperty("height", "auto", "important");
  }
};

// ซ่อนป้าย ::after ตัวซ้ำบนกล่องถ้วย/เหรียญ (เพราะสร้างปุ่มจริงให้แล้ว)
const _fixAwardStyle = document.createElement("style");
_fixAwardStyle.textContent = `body.is-admin-mode .award-upload-slot::after { display: none !important; }`;
document.head.appendChild(_fixAwardStyle);

// =========================================================
// 1. ระบบลิ้นชักเมนู (Slide-out Drawer) & 2. ระบบล็อกแอดมินร่วมกัน 100%
// =========================================================

function toggleNavDrawer(forceState) {
  const drawer = document.getElementById("nav-menu");
  const backdrop = document.getElementById("nav-drawer-backdrop");
  if (!drawer) return;

  const isOpen = typeof forceState === "boolean" ? forceState : !drawer.classList.contains("open");
  drawer.classList.toggle("open", isOpen);
  if (backdrop) backdrop.classList.toggle("open", isOpen);
  document.body.style.overflow = isOpen ? "hidden" : "";
}

// เชื่อมปุ่ม Hamburger ให้เปิดลิ้นชักและปิดอัตโนมัติเมื่อเลือกหน้า
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("mobile-menu-btn");
  if (menuBtn) {
    menuBtn.onclick = (e) => {
      e.stopPropagation();
      toggleNavDrawer();
    };
  }
  document.querySelectorAll(".nav-drawer .nav-link").forEach(link => {
    link.addEventListener("click", () => toggleNavDrawer(false));
  });
});

// อัปเกรดระบบล็อกจุดแก้ไขของแอดมินหลายคนให้แม่นยำและปลดล็อกเมื่อปิดหน้าต่าง
sendFieldLock = async function (lockAction, fieldKey = "") {
  if (!GAS_WEB_APP_URL || !document.body.classList.contains("is-admin-mode")) return;
  try {
    await fetch(GAS_WEB_APP_URL, {
      method: "POST",
      keepalive: true, // ส่งคำสั่งปลดล็อกสำเร็จแม้แอดมินจะกดปิดแท็บเบราว์เซอร์ทันที
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "updateLock",
        lockAction: lockAction,
        fieldKey: fieldKey,
        adminId: MY_ADMIN_SESSION_ID
      })
    });
  } catch (e) {}
};

// ล็อกจุดที่กำลังปรับขนาดรูปภาพด้วย เพื่อไม่ให้แอดมิน 2 คนย่อขยายรูปเดียวกันชนกัน
const _lockImgClick = document.addEventListener("click", (e) => {
  if (!document.body.classList.contains("is-admin-mode")) return;
  const img = e.target.closest("img");
  if (img && selectedResizableKey) {
    sendFieldLock("lock", "img_" + selectedResizableKey);
  }
});

// ปลดล็อกอัตโนมัติเมื่อแอดมินปิดแท็บหรือออกจากหน้าเว็บ
window.addEventListener("beforeunload", () => {
  if (document.body.classList.contains("is-admin-mode")) {
    sendFieldLock("unlock");
  }
});

// เร่งจังหวะตรวจสอบสถานะล็อกของทีมแอดมินเป็นทุก 3.5 วินาที เพื่อป้องกันการกดชนกันแบบเรียลไทม์
startRealtimeAdminSync = function () {
  if (realtimeSyncTimer) clearInterval(realtimeSyncTimer);
  realtimeSyncTimer = setInterval(async () => {
    if (!GAS_WEB_APP_URL || !document.body.classList.contains("is-admin-mode")) return;
    try {
      const res = await fetch(GAS_WEB_APP_URL + "?t=" + Date.now());
      const result = await res.json();
      if (result.status === "success" && result.settings) {
        const locks = result.settings.activeLocks
          ? (typeof result.settings.activeLocks === "string" ? JSON.parse(result.settings.activeLocks) : result.settings.activeLocks)
          : {};
        renderPeerLocks(locks);

        // ล็อกรูปภาพที่เพื่อนกำลังปรับขนาดอยู่เช่นกัน
        document.querySelectorAll("img").forEach(img => {
          const imgKey = "img_" + getUniqueImageKey(img);
          const lockInfo = locks[imgKey];
          if (lockInfo && lockInfo.adminId !== MY_ADMIN_SESSION_ID) {
            img.classList.add("pyrc-locked-by-peer");
          } else {
            img.classList.remove("pyrc-locked-by-peer");
          }
        });

        // อัปเดตข้อความของจุดที่เราไม่ได้กำลังพิมพ์อยู่ให้ตรงกับเพื่อนทันที
        if (result.settings.liveTexts) {
          const texts = typeof result.settings.liveTexts === "string"
            ? JSON.parse(result.settings.liveTexts)
            : result.settings.liveTexts;
          Object.keys(texts).forEach(key => {
            const el = document.querySelector(`[data-editable="${key}"]`);
            if (el && document.activeElement !== el && !el.classList.contains("pyrc-locked-by-peer") && el.innerHTML !== texts[key]) {
              el.innerHTML = texts[key];
            }
          });
        }
      }
    } catch (e) {}
  }, 3500);
};
