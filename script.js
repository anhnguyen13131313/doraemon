const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let jumpHeight = 0;
let jumpSpeed = 0;
let isJumping = false;

// =============================
// CÁC HÀM VẼ CƠ BẢN
// =============================

function drawCircle(
  x,
  y,
  radius,
  fillColor,
  strokeColor = "#222",
  lineWidth = 4,
) {
  ctx.beginPath();

  ctx.arc(x, y, radius, 0, Math.PI * 2);

  ctx.fillStyle = fillColor;
  ctx.fill();

  if (strokeColor) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  ctx.closePath();
}

function drawEllipse(
  x,
  y,
  radiusX,
  radiusY,
  fillColor,
  strokeColor = "#222",
  lineWidth = 4,
) {
  ctx.beginPath();

  ctx.ellipse(x, y, radiusX, radiusY, 0, 0, Math.PI * 2);

  ctx.fillStyle = fillColor;
  ctx.fill();

  if (strokeColor) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  ctx.closePath();
}

function drawLine(startX, startY, endX, endY, color = "#222", lineWidth = 4) {
  ctx.beginPath();

  ctx.moveTo(startX, startY);
  ctx.lineTo(endX, endY);

  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";

  ctx.stroke();
  ctx.closePath();
}

// =============================
// VẼ NỀN
// =============================

function drawBackground(time) {
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);

  gradient.addColorStop(0, "#72d6ff");
  gradient.addColorStop(0.65, "#dff7ff");
  gradient.addColorStop(1, "#90df83");

  ctx.fillStyle = gradient;

  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawSun();
  drawMovingClouds(time);
  drawGround();
}

function drawSun() {
  drawCircle(105, 95, 45, "#ffd93d", null);

  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI * 2 * i) / 8;

    const startX = 105 + Math.cos(angle) * 58;

    const startY = 95 + Math.sin(angle) * 58;

    const endX = 105 + Math.cos(angle) * 78;

    const endY = 95 + Math.sin(angle) * 78;

    drawLine(startX, startY, endX, endY, "#ffd93d", 6);
  }
}

function drawCloud(x, y, scale) {
  ctx.save();

  ctx.translate(x, y);
  ctx.scale(scale, scale);

  drawCircle(-35, 5, 30, "white", null);
  drawCircle(0, -10, 42, "white", null);
  drawCircle(40, 5, 32, "white", null);

  ctx.fillStyle = "white";

  ctx.fillRect(-35, 5, 75, 30);

  ctx.restore();
}

function drawMovingClouds(time) {
  const cloud1X = ((time * 0.025) % 1100) - 150;

  const cloud2X = ((time * 0.015 + 450) % 1100) - 150;

  drawCloud(cloud1X, 120, 1);
  drawCloud(cloud2X, 215, 0.75);
}

function drawGround() {
  ctx.fillStyle = "#72cb68";

  ctx.beginPath();

  ctx.moveTo(0, 520);

  ctx.quadraticCurveTo(220, 475, 450, 525);

  ctx.quadraticCurveTo(680, 570, 900, 510);

  ctx.lineTo(900, 650);
  ctx.lineTo(0, 650);

  ctx.closePath();
  ctx.fill();
}

// =============================
// VẼ BÓNG NHÂN VẬT
// =============================

function drawShadow(jumpHeight) {
  const shadowScale = 1 - Math.min(jumpHeight / 250, 0.35);

  ctx.save();

  ctx.translate(450, 580);
  ctx.scale(shadowScale, 1);

  ctx.beginPath();

  ctx.ellipse(0, 0, 125, 25, 0, 0, Math.PI * 2);

  ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
  ctx.fill();

  ctx.restore();
}

// =============================
// VẼ DORAEMON
// =============================

function drawDoraemon(time) {
  const bounce = Math.sin(time * 0.004) * 5;

  const wave = Math.sin(time * 0.007) * 0.35;

  const bellSwing = Math.sin(time * 0.009) * 0.18;

  const blinkTime = time % 3500;

  const isBlinking = blinkTime > 3150 && blinkTime < 3300;

  ctx.save();

  ctx.translate(450, 335 + bounce - jumpHeight);

  drawTail();

  drawBody();

  drawFeet();

  drawLeftArm(wave);

  drawRightArm();

  drawHead();

  drawFace();

  drawEyes(isBlinking);

  drawNose();

  drawWhiskers();

  drawMouth();

  drawCollar();

  drawBell(bellSwing);

  drawBelly();

  drawPocket();

  ctx.restore();
}

// =============================
// ĐUÔI
// =============================

function drawTail() {
  drawLine(105, 85, 155, 115, "#222", 14);

  drawCircle(165, 120, 24, "#e9232f", "#222", 5);
}

// =============================
// THÂN
// =============================

function drawBody() {
  drawEllipse(0, 100, 112, 145, "#079ce5", "#222", 6);
}

// =============================
// CHÂN
// =============================

function drawFeet() {
  drawEllipse(-66, 220, 70, 35, "white", "#222", 6);

  drawEllipse(66, 220, 70, 35, "white", "#222", 6);

  drawLine(0, 188, 0, 215, "#222", 5);
}

// =============================
// TAY TRÁI ĐANG VẪY
// =============================

function drawLeftArm(wave) {
  ctx.save();

  ctx.translate(-105, 55);

  ctx.rotate(-0.9 + wave);

  ctx.beginPath();

  ctx.moveTo(0, 0);
  ctx.lineTo(-78, 0);

  ctx.strokeStyle = "#079ce5";
  ctx.lineWidth = 48;
  ctx.lineCap = "round";
  ctx.stroke();

  drawCircle(-95, 0, 31, "white", "#222", 6);

  ctx.restore();
}

// =============================
// TAY PHẢI
// =============================

function drawRightArm() {
  ctx.save();

  ctx.translate(100, 62);
  ctx.rotate(0.5);

  ctx.beginPath();

  ctx.moveTo(0, 0);
  ctx.lineTo(62, 42);

  ctx.strokeStyle = "#079ce5";
  ctx.lineWidth = 46;
  ctx.lineCap = "round";
  ctx.stroke();

  drawCircle(78, 52, 30, "white", "#222", 6);

  ctx.restore();
}

// =============================
// ĐẦU
// =============================

function drawHead() {
  drawCircle(0, -75, 155, "#079ce5", "#222", 7);
}

// =============================
// KHUÔN MẶT TRẮNG
// =============================

function drawFace() {
  ctx.beginPath();

  ctx.moveTo(-115, -75);

  ctx.bezierCurveTo(-110, -165, -55, -190, 0, -175);

  ctx.bezierCurveTo(55, -190, 110, -165, 115, -75);

  ctx.bezierCurveTo(122, 25, 65, 70, 0, 70);

  ctx.bezierCurveTo(-65, 70, -122, 25, -115, -75);

  ctx.closePath();

  ctx.fillStyle = "white";
  ctx.fill();

  ctx.strokeStyle = "#222";
  ctx.lineWidth = 5;
  ctx.stroke();
}

// =============================
// MẮT
// =============================

function drawEyes(isBlinking) {
  if (isBlinking) {
    drawLine(-58, -167, -10, -167, "#222", 6);

    drawLine(10, -167, 58, -167, "#222", 6);

    return;
  }

  drawEllipse(-33, -165, 34, 48, "white", "#222", 5);

  drawEllipse(33, -165, 34, 48, "white", "#222", 5);

  drawEllipse(-18, -158, 8, 14, "#222", null);

  drawEllipse(18, -158, 8, 14, "#222", null);

  drawCircle(-15, -163, 3, "white", null);

  drawCircle(21, -163, 3, "white", null);
}

// =============================
// MŨI
// =============================

function drawNose() {
  drawCircle(0, -117, 19, "#ef1b2d", "#222", 5);

  drawCircle(-6, -124, 6, "white", null);

  drawLine(0, -97, 0, -49, "#222", 5);
}

// =============================
// RÂU
// =============================

function drawWhiskers() {
  drawLine(-45, -92, -112, -116, "#222", 5);

  drawLine(-48, -72, -119, -72, "#222", 5);

  drawLine(-45, -50, -112, -28, "#222", 5);

  drawLine(45, -92, 112, -116, "#222", 5);

  drawLine(48, -72, 119, -72, "#222", 5);

  drawLine(45, -50, 112, -28, "#222", 5);
}

// =============================
// MIỆNG
// =============================

function drawMouth() {
  ctx.beginPath();

  ctx.moveTo(-72, -40);

  ctx.bezierCurveTo(-58, 25, -20, 48, 0, 48);

  ctx.bezierCurveTo(20, 48, 58, 25, 72, -40);

  ctx.quadraticCurveTo(0, -18, -72, -40);

  ctx.closePath();

  ctx.fillStyle = "#e91c2b";
  ctx.fill();

  ctx.strokeStyle = "#222";
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.beginPath();

  ctx.moveTo(-38, 31);

  ctx.quadraticCurveTo(0, 2, 38, 31);

  ctx.quadraticCurveTo(0, 50, -38, 31);

  ctx.fillStyle = "#ff8b35";
  ctx.fill();

  ctx.strokeStyle = "#222";
  ctx.lineWidth = 4;
  ctx.stroke();
}

// =============================
// VÒNG CỔ
// =============================

function drawCollar() {
  ctx.beginPath();

  ctx.roundRect(-105, 57, 210, 30, 15);

  ctx.fillStyle = "#ef1b2d";
  ctx.fill();

  ctx.strokeStyle = "#222";
  ctx.lineWidth = 5;
  ctx.stroke();
}

// =============================
// CHUÔNG
// =============================

function drawBell(bellSwing) {
  ctx.save();

  ctx.translate(0, 90);
  ctx.rotate(bellSwing);

  drawCircle(0, 0, 25, "#ffd52d", "#222", 5);

  drawLine(-22, -5, 22, -5, "#222", 4);

  drawCircle(0, 4, 5, "#6f5311", "#222", 2);

  drawLine(0, 9, 0, 20, "#222", 3);

  ctx.restore();
}

// =============================
// BỤNG
// =============================

function drawBelly() {
  drawEllipse(0, 135, 82, 92, "white", "#222", 5);
}

// =============================
// TÚI THẦN KỲ
// =============================

function drawPocket() {
  ctx.beginPath();

  ctx.moveTo(-55, 135);
  ctx.lineTo(55, 135);

  ctx.bezierCurveTo(52, 190, 25, 205, 0, 205);

  ctx.bezierCurveTo(-25, 205, -52, 190, -55, 135);

  ctx.closePath();

  ctx.fillStyle = "white";
  ctx.fill();

  ctx.strokeStyle = "#222";
  ctx.lineWidth = 5;
  ctx.stroke();
}

// =============================
// XỬ LÝ NHẢY
// =============================

canvas.addEventListener("click", function () {
  if (isJumping === false) {
    isJumping = true;
    jumpSpeed = 18;
  }
});

function updateJump() {
  if (isJumping === false) {
    return;
  }

  jumpHeight += jumpSpeed;

  jumpSpeed -= 1;

  if (jumpHeight <= 0) {
    jumpHeight = 0;
    jumpSpeed = 0;
    isJumping = false;
  }
}

// =============================
// ANIMATION
// =============================

function animate(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  updateJump();

  drawBackground(time);

  drawShadow(jumpHeight);

  drawDoraemon(time);

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
