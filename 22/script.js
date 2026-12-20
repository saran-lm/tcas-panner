// ====================================================================
// Starter Script สำหรับคาบ DOM & Events (Day 2 เช้า 09:00–10:30 น.)
// เป้าหมาย: ฝึกจับ Element -> ฟัง Event -> อ่านค่า .value -> เปลี่ยนหน้าจอสด!
// ====================================================================
console.log("JS เชื่อมติดแล้ว! พร้อมลุย DOM & Events");

// --------------------------------------------------------------------
// STEP 1 (DOM Selection): จับคู่ Element จากหน้า HTML มาเก็บไว้ในตัวแปร
// ใช้ document.querySelector("#ชื่อid") หรือ document.getElementById("ชื่อid")
// --------------------------------------------------------------------
const themeBtn = document.querySelector("#themeBtn");
const practiceCount = document.querySelector("#practiceCount");
const plusBtn = document.querySelector("#plusBtn");

const scoreForm = document.querySelector("#scoreForm");
const studentNameInput = document.querySelector("#studentName");
const workScoreInput = document.querySelector("#workScore");
const examScoreInput = document.querySelector("#examScore");
const resetBtn = document.querySelector("#resetBtn");
const errorMsg = document.querySelector("#errorMsg");

const resultCard = document.querySelector("#resultCard");
const totalScoreEl = document.querySelector("#totalScore");
const gradeBadge = document.querySelector("#gradeBadge");
const resultMsg = document.querySelector("#resultMsg");

// --------------------------------------------------------------------
// STEP 2 (Click Event + classList & textContent):
// ลองทำ 2 ปุ่มนี้พร้อมกันก่อน เพื่อให้เห็น DOM ขยับสดบนหน้าจอ!
// --------------------------------------------------------------------
let count = 0;

// TODO 2.1: กดปุ่ม +1 รอบ (plusBtn) แล้วให้ count เพิ่มขึ้น 1 และโชว์ใน practiceCount
// คำใบ้:
plusBtn.addEventListener("click", () => {
   count = count + 1;
   practiceCount.textContent = count;
 });
 clear.addEventListener("click", () => {
   count = count = 0;
   practiceCount.textContent = count;
 });

scoreForm.addEventListener("submit", (e) => {
  // ⭐ คาถาหยุดเวลา: ห้ามหน้าเว็บรีเฟรชเอง!
  e.preventDefault();

  // อ่านค่า + ล้างช่องพิมพ์ + ย้ายเคอร์เซอร์กลับมาพร้อมพิมพ์ต่อ
  const name = studentNameInput.value.trim();
  studentNameInput.value = "";
  studentNameInput.focus();
});

if (total >= 80) {
  resultCard.className = "card result-card status-pass";
  gradeBadge.textContent = "🏆 เกรด A (ดีเยี่ยม!)";
  resultMsg.textContent = `สุดยอดมาก ${name}!`;
} else if (total >= 50) {
  resultCard.className = "card result-card status-mid";
  gradeBadge.textContent = "✅ ผ่านเกณฑ์ (B–C)";
  resultMsg.textContent = `เยี่ยมเลย ${name}!`;
} else {
  resultCard.className = "card result-card status-fail";
  gradeBadge.textContent = "💪 ต้องฟิตเพิ่ม";
  resultMsg.textContent = `สู้ๆ นะ ${name}!`;
}

resetBtn.addEventListener("click", () => {
  scoreForm.reset();
  errorMsg.textContent = "";
  resultCard.className = "card result-card";
  gradeBadge.textContent = "รอคำนวณ...";
  totalScoreEl.textContent = "-- / 100";
  resultMsg.textContent = "กรอกข้อมูลด้านบนแล้วกดคำนวณ!";
});


// TODO 2.2: กดปุ่มสลับโหมดสี (themeBtn) แล้วสลับคลาส "dark-mode" บน document.body
// คำใบ้:
themeBtn.addEventListener("click", () => {
   document.body.classList.toggle("dark-mode");
 });

// --------------------------------------------------------------------
//STEP 3 & 4 (Form Submit Event + e.preventDefault + อ่าน .value + ดักช่องว่าง):
//Event "submit" บน scoreForm เพื่อคำนวณคะแนนเก็บ + คะแนนสอบ
// --------------------------------------------------------------------
// TODO 3 & 4: เปิดคอมเมนต์แล้วเติมโค้ดในฟังก์ชันด้านล่างให้ครบ!
//
//scoreForm.addEventListener("submit", (e) => {
//e.preventDefault();
//errorMsg.textContent = "";
//}
//
//   // 2) อ่านค่าจากช่อง input (.value และ .trim() ตัดช่องว่าง)
const name = studentNameInput.value.trim() || "น้องค่ายเว็บ";
const workRaw = workScoreInput.value;
const examRaw = examScoreInput.value;
//
//   // 3) ดักช่องว่างก่อนคำนวณ
//if (workRaw === "" || examRaw === "") {
//errorMsg.textContent = "⚠️ กรุณากรอกคะแนนเก็บและคะแนนสอบให้ครบก่อนนะ!";
//return;
//}

//   // 4) แปลงข้อความเป็นตัวเลขด้วย Number(...) แล้วดักช่วงคะแนน 0–50
//const work = Number(workRaw);
//const exam = Number(examRaw);
//if (work < 0 || work > 50 || exam < 0 || exam > 50) {
//errorMsg.textContent = "⚠️ คะแนนแต่ละช่องต้องอยู่ระหว่าง 0 ถึง 50 เท่านั้น!";
//return;
//}
//
//   // 5) คำนวณคะแนนรวมและแสดงผลบนหน้าจอ
//   const total = work + exam;
//   totalScoreEl.textContent = `${total} / 100`;
//
//   // ------------------------------------------------------------------
//   // STEP 5 (CHALLENGE ให้ลองทำเอง 10 นาที!):
//   // เขียนเงื่อนไข if / else if / else ตัดเกรด + เปลี่ยนสีกล่อง resultCard
//   //   - ถ้า total >= 80 -> เกรด A, คลาส "card result-card status-pass"
//   //   - ถ้า total >= 50 -> ผ่านเกณฑ์, คลาส "card result-card status-mid"
//   //   - น้อยกว่า 50     -> ต้องฟิตเพิ่ม, คลาส "card result-card status-fail"
//   // ------------------------------------------------------------------
//   // เขียนโค้ด Challenge ของน้องตรงนี้ได้เลย!
// });

// --------------------------------------------------------------------
// BONUS CHALLENGE: ปุ่ม "ล้างค่า" (resetBtn)
// กดแล้วล้างช่อง input ทั้งหมด และรีเซ็ตกล่องผลลัพธ์กลับเป็นค่าเริ่มต้น
// --------------------------------------------------------------------
// resetBtn.addEventList
// ener("click", () => {
//   ...
// });
