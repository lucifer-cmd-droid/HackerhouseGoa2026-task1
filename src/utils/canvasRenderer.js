import QRCode from 'qrcode';

/**
 * Canvas Renderer Engine for HH Goa 2026 Builder Studio
 * Aesthetic: Forest Green Cyberpunk & Abstract Color
 * Palette: Deep Forest Black (#022c22), Emerald (#064e3b), Neon Mint (#34d399), Purple (#a855f7), Magenta (#ec4899), Gold (#eab308).
 * Dynamic Individual Real Scannable QR Code Generator.
 * Smart Auto-Fit + Pan / Zoom support.
 * Strictly ZERO Emojis.
 */

// Helper to draw rounded rectangle
function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Draw Forest Green & Multi-Color Abstract Generative Wave Backdrop
 */
function drawAbstractForestBackground(ctx, width, height) {
  // Deep Forest Black Base (#022c22)
  ctx.fillStyle = '#022c22';
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Wave 1: Neon Mint & Emerald Glow Arc
  const grad1 = ctx.createLinearGradient(0, 0, width, height);
  grad1.addColorStop(0, 'rgba(52, 211, 153, 0.3)');
  grad1.addColorStop(0.5, 'rgba(16, 185, 129, 0.25)');
  grad1.addColorStop(1, 'transparent');
  ctx.fillStyle = grad1;
  ctx.beginPath();
  ctx.moveTo(0, height * 0.35);
  ctx.bezierCurveTo(width * 0.3, height * 0.1, width * 0.7, height * 0.6, width, height * 0.2);
  ctx.lineTo(width, 0);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fill();

  // Wave 2: Purple, Magenta & Gold Light Refraction Arc
  const grad2 = ctx.createLinearGradient(width, height, 0, 0);
  grad2.addColorStop(0, 'rgba(168, 85, 247, 0.25)');
  grad2.addColorStop(0.5, 'rgba(236, 72, 153, 0.2)');
  grad2.addColorStop(0.85, 'rgba(234, 179, 8, 0.18)');
  grad2.addColorStop(1, 'transparent');
  ctx.fillStyle = grad2;
  ctx.beginPath();
  ctx.moveTo(0, height * 0.8);
  ctx.bezierCurveTo(width * 0.4, height, width * 0.8, height * 0.35, width, height * 0.7);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  // Shimmer Line Vectors
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-100, height * 0.45);
  ctx.bezierCurveTo(width * 0.2, height * 0.2, width * 0.6, height * 0.8, width + 100, height * 0.5);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(168, 85, 247, 0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-100, height * 0.65);
  ctx.bezierCurveTo(width * 0.3, height * 0.85, width * 0.7, height * 0.3, width + 100, height * 0.75);
  ctx.stroke();

  ctx.restore();

  // Fine Grid Overlay
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.035)';
  ctx.lineWidth = 1.5;
  const gridSize = 45;
  for (let x = 0; x < width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}

/**
 * Render Format A: PFP Profile Picture Overlay Frame (1080x1080px)
 */
export function renderFormatACanvas(canvas, imgElement, options = {}) {
  const {
    zoom = 1,
    panX = 0,
    panY = 0,
    theme = 'mint',
    tag = 'BUILDER'
  } = options;

  const width = 1080;
  const height = 1080;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);

  // 1. Draw Forest Green & Multi-Color Abstract Backdrop
  drawAbstractForestBackground(ctx, width, height);

  const centerX = width / 2;
  const centerY = height / 2;
  const radius = 420; // 840px diameter
  const diameter = radius * 2;

  // 2. Circular Photo Aperture with Smart Auto-Fit
  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.clip();

  if (imgElement && imgElement.complete && imgElement.naturalWidth > 0) {
    const imgW = imgElement.naturalWidth;
    const imgH = imgElement.naturalHeight;

    const coverScale = Math.max(diameter / imgW, diameter / imgH);
    const finalW = imgW * coverScale * zoom;
    const finalH = imgH * coverScale * zoom;

    const drawX = centerX - finalW / 2 + panX;
    const drawY = centerY - finalH / 2 + panY;

    ctx.drawImage(imgElement, drawX, drawY, finalW, finalH);
  } else {
    ctx.fillStyle = '#064e3b';
    ctx.fillRect(centerX - radius, centerY - radius, diameter, diameter);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 32px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('NO IMAGE UPLOADED', centerX, centerY);
  }
  ctx.restore();

  // 3. Multi-Layer Glowing Gradient Rings (Neon Mint -> Emerald -> Purple -> Magenta -> Gold)
  ctx.save();

  const ringGrad = ctx.createConicGradient(0, centerX, centerY);
  ringGrad.addColorStop(0, '#34d399');
  ringGrad.addColorStop(0.25, '#10b981');
  ringGrad.addColorStop(0.5, '#a855f7');
  ringGrad.addColorStop(0.75, '#ec4899');
  ringGrad.addColorStop(0.9, '#eab308');
  ringGrad.addColorStop(1, '#34d399');

  ctx.shadowColor = 'rgba(52, 211, 153, 0.5)';
  ctx.shadowBlur = 40;
  ctx.strokeStyle = ringGrad;
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 2, 0, Math.PI * 2);
  ctx.stroke();

  // Inner Shimmer Circuit Ring
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 3;
  ctx.setLineDash([14, 14]);
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius - 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Radial Tech Vector Ticks
  const numTicks = 36;
  for (let i = 0; i < numTicks; i++) {
    const angle = (i * Math.PI * 2) / numTicks;
    const tickOuter = radius + 24;
    const tickInner = radius + (i % 3 === 0 ? 38 : 30);
    const x1 = centerX + Math.cos(angle) * tickOuter;
    const y1 = centerY + Math.sin(angle) * tickOuter;
    const x2 = centerX + Math.cos(angle) * tickInner;
    const y2 = centerY + Math.sin(angle) * tickInner;

    ctx.strokeStyle = i % 3 === 0 ? '#34d399' : 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = i % 3 === 0 ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // 4. Header Banner: HH GOA 2026 // HACKER HOUSE (Text Only)
  ctx.fillStyle = '#022c22';
  drawRoundedRect(ctx, centerX - 290, 50, 580, 64, 16);
  ctx.fill();

  const borderGrad = ctx.createLinearGradient(centerX - 290, 50, centerX + 290, 50);
  borderGrad.addColorStop(0, '#34d399');
  borderGrad.addColorStop(0.5, '#a855f7');
  borderGrad.addColorStop(1, '#ec4899');
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('HH GOA 2026 // HACKER HOUSE', centerX, 82);

  // Geometric Vector Dots
  ctx.fillStyle = '#34d399';
  ctx.beginPath();
  ctx.arc(centerX - 250, 82, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ec4899';
  ctx.beginPath();
  ctx.arc(centerX + 250, 82, 6, 0, Math.PI * 2);
  ctx.fill();

  // 5. Footer Status Tag (Strictly NO Emojis)
  const badgeWidth = 440;
  const badgeHeight = 72;
  const badgeY = height - 120;

  const badgeGrad = ctx.createLinearGradient(centerX - badgeWidth / 2, badgeY, centerX + badgeWidth / 2, badgeY);
  badgeGrad.addColorStop(0, '#34d399');
  badgeGrad.addColorStop(0.5, '#10b981');
  badgeGrad.addColorStop(1, '#a855f7');

  ctx.shadowColor = 'rgba(52, 211, 153, 0.4)';
  ctx.shadowBlur = 25;
  ctx.fillStyle = badgeGrad;
  drawRoundedRect(ctx, centerX - badgeWidth / 2, badgeY, badgeWidth, badgeHeight, 36);
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.fillStyle = '#022c22';
  ctx.font = '900 30px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`LOCKED IN // ${tag}`, centerX, badgeY + badgeHeight / 2);

  // 6. Corner Cyber Brackets
  const cornerOffset = 50;
  const cornerLength = 40;
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 4;

  ctx.beginPath();
  ctx.moveTo(cornerOffset, cornerOffset + cornerLength);
  ctx.lineTo(cornerOffset, cornerOffset);
  ctx.lineTo(cornerOffset + cornerLength, cornerOffset);
  ctx.stroke();

  ctx.strokeStyle = '#ec4899';
  ctx.beginPath();
  ctx.moveTo(width - cornerOffset - cornerLength, cornerOffset);
  ctx.lineTo(width - cornerOffset);
  ctx.lineTo(width - cornerOffset, cornerOffset + cornerLength);
  ctx.stroke();

  ctx.strokeStyle = '#a855f7';
  ctx.beginPath();
  ctx.moveTo(cornerOffset, height - cornerOffset - cornerLength);
  ctx.lineTo(cornerOffset, height - cornerOffset);
  ctx.lineTo(cornerOffset + cornerLength, height - cornerOffset);
  ctx.stroke();

  ctx.strokeStyle = '#eab308';
  ctx.beginPath();
  ctx.moveTo(width - cornerOffset - cornerLength, height - cornerOffset);
  ctx.lineTo(width - cornerOffset, height - cornerOffset);
  ctx.lineTo(width - cornerOffset, height - cornerOffset - cornerLength);
  ctx.stroke();

  // Watermarks
  ctx.fillStyle = 'rgba(236, 253, 245, 0.4)';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('SYS.VER // 2026.1', 60, height - 30);
  ctx.textAlign = 'right';
  ctx.fillText('COASTAL BUILDER STUDIO', width - 60, height - 30);

  ctx.restore();
}

/**
 * Render Format B: Builder ID Card (1200x630px) with Dynamic Scannable QR Code
 */
export async function renderFormatBCanvas(canvas, imgElement, options = {}) {
  const {
    name = 'Alex Rivera',
    stack = 'AI Architect // Rust',
    title = 'Student Founder / CEO',
    badgeId = 'HHG-2026-5466',
    zoom = 1,
    panX = 0,
    panY = 0
  } = options;

  const width = 1200;
  const height = 630;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);

  // 1. Draw Forest Green & Multi-Color Abstract Backdrop
  drawAbstractForestBackground(ctx, width, height);

  // Outer Card Frame with Multi-Color Glow
  ctx.save();
  const cardGrad = ctx.createLinearGradient(0, 0, width, height);
  cardGrad.addColorStop(0, '#34d399');
  cardGrad.addColorStop(0.33, '#10b981');
  cardGrad.addColorStop(0.66, '#a855f7');
  cardGrad.addColorStop(1, '#ec4899');

  ctx.shadowColor = 'rgba(52, 211, 153, 0.35)';
  ctx.shadowBlur = 30;
  ctx.strokeStyle = cardGrad;
  ctx.lineWidth = 6;
  drawRoundedRect(ctx, 20, 20, width - 40, height - 40, 24);
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Inner Accent Trim
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 28, 28, width - 56, height - 56, 18);
  ctx.stroke();

  // 2. Holographic Top Banner (HH GOA 2026 // HACKER HOUSE BUILDER BADGE)
  const headerHeight = 70;
  const headerGrad = ctx.createLinearGradient(30, 30, width - 30, 30);
  headerGrad.addColorStop(0, 'rgba(52, 211, 153, 0.2)');
  headerGrad.addColorStop(0.5, 'rgba(168, 85, 247, 0.25)');
  headerGrad.addColorStop(1, 'rgba(236, 72, 153, 0.2)');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(30, 30, width - 60, headerHeight);

  ctx.strokeStyle = cardGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 30 + headerHeight);
  ctx.lineTo(width - 30, 30 + headerHeight);
  ctx.stroke();

  // Header Title Text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px "Space Grotesk", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('HH GOA 2026 // HACKER HOUSE BUILDER BADGE', 55, 30 + headerHeight / 2);

  // Status Pill Right (No Emojis)
  const pillW = 180;
  const pillH = 34;
  const pillX = width - 55 - pillW;
  const pillY = 30 + (headerHeight - pillH) / 2;

  ctx.fillStyle = 'rgba(52, 211, 153, 0.15)';
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 17);
  ctx.fill();
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#34d399';
  ctx.beginPath();
  ctx.arc(pillX + 20, pillY + pillH / 2, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('SYSTEM ONLINE', pillX + 34, pillY + pillH / 2 + 1);

  // 3. Left Section - Avatar Container with Multi-Color Gradient Border
  const photoSize = 250;
  const photoX = 65;
  const photoY = 135;

  ctx.fillStyle = '#064e3b';
  drawRoundedRect(ctx, photoX - 10, photoY - 10, photoSize + 20, photoSize + 20, 16);
  ctx.fill();

  // Vibrant Gradient Avatar Border
  const avatarGrad = ctx.createLinearGradient(photoX, photoY, photoX + photoSize, photoY + photoSize);
  avatarGrad.addColorStop(0, '#34d399');
  avatarGrad.addColorStop(0.5, '#a855f7');
  avatarGrad.addColorStop(1, '#ec4899');
  ctx.strokeStyle = avatarGrad;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.save();
  drawRoundedRect(ctx, photoX, photoY, photoSize, photoSize, 12);
  ctx.clip();

  if (imgElement && imgElement.complete && imgElement.naturalWidth > 0) {
    const imgW = imgElement.naturalWidth;
    const imgH = imgElement.naturalHeight;

    const coverScale = Math.max(photoSize / imgW, photoSize / imgH);
    const finalW = imgW * coverScale * zoom;
    const finalH = imgH * coverScale * zoom;

    const drawX = photoX + photoSize / 2 - finalW / 2 + panX;
    const drawY = photoY + photoSize / 2 - finalH / 2 + panY;

    ctx.drawImage(imgElement, drawX, drawY, finalW, finalH);
  } else {
    ctx.fillStyle = '#022c22';
    ctx.fillRect(photoX, photoY, photoSize, photoSize);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('NO IMAGE', photoX + photoSize / 2, photoY + photoSize / 2);
  }
  ctx.restore();

  // Tech Corner Accents
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(photoX - 14, photoY + 20);
  ctx.lineTo(photoX - 14, photoY - 14);
  ctx.lineTo(photoX + 20, photoY - 14);
  ctx.stroke();

  ctx.strokeStyle = '#ec4899';
  ctx.beginPath();
  ctx.moveTo(photoX + photoSize + 14, photoY + photoSize - 20);
  ctx.lineTo(photoX + photoSize + 14, photoY + photoSize + 14);
  ctx.lineTo(photoX + photoSize - 20, photoY + photoSize + 14);
  ctx.stroke();

  // Verified Badge Label under Avatar
  ctx.fillStyle = avatarGrad;
  drawRoundedRect(ctx, photoX - 10, photoY + photoSize + 22, photoSize + 20, 36, 8);
  ctx.fill();

  ctx.fillStyle = '#022c22';
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('OFFICIAL BUILDER', photoX + photoSize / 2, photoY + photoSize + 40);

  // 4. Right Section - Builder Information (No Emojis)
  const infoX = 370;

  // Name
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 42px "Space Grotesk", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  const truncatedName = name.length > 22 ? name.substring(0, 22) + '...' : name;
  ctx.fillText(truncatedName.toUpperCase(), infoX, 135);

  // Builder Title (Dynamic Title Box with Neon Border)
  const titleY = 195;
  ctx.fillStyle = 'rgba(168, 85, 247, 0.2)';
  drawRoundedRect(ctx, infoX, titleY, 460, 44, 8);
  ctx.fill();

  const titleGrad = ctx.createLinearGradient(infoX, titleY, infoX + 460, titleY);
  titleGrad.addColorStop(0, '#a855f7');
  titleGrad.addColorStop(1, '#ec4899');
  ctx.strokeStyle = titleGrad;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#e9d5ff';
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText(`TITLE // ${title}`, infoX + 16, titleY + 22);

  // Primary Stack / Role
  const stackY = 255;
  ctx.fillStyle = 'rgba(236, 253, 245, 0.5)';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText('PRIMARY STACK / ROLE', infoX, stackY);

  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 22px "JetBrains Mono", sans-serif';
  const truncatedStack = stack.length > 32 ? stack.substring(0, 32) + '...' : stack;
  ctx.fillText(truncatedStack, infoX, stackY + 24);

  // Badge ID & Location Info
  const idY = 325;
  ctx.fillStyle = 'rgba(236, 253, 245, 0.5)';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText('BADGE ID', infoX, idY);
  ctx.fillText('LOCATION & DATES', infoX + 260, idY);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  ctx.fillText(badgeId, infoX, idY + 24);
  ctx.fillText('GOA, INDIA // OCT 2026', infoX + 260, idY + 24);

  // Divider Line
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(infoX, 395);
  ctx.lineTo(width - 60, 395);
  ctx.stroke();

  // 5. Footer Barcode & DYNAMIC REAL SCANNABLE QR CODE Section
  const footerY = 415;

  // Barcode graphics generator
  ctx.fillStyle = '#ffffff';
  const barcodeX = infoX;
  const barcodeY = footerY + 10;
  const barHeights = 50;

  const barcodePattern = [3, 1, 4, 2, 1, 3, 5, 2, 1, 4, 2, 3, 1, 5, 2, 1, 4, 3, 2, 1, 3, 4, 2, 1, 3, 2, 4, 1, 3, 2, 1, 4, 2, 3];
  let currentBarX = barcodeX;
  barcodePattern.forEach((w) => {
    ctx.fillRect(currentBarX, barcodeY, w * 2, barHeights);
    currentBarX += w * 2 + 3;
  });

  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.font = '12px "JetBrains Mono", monospace';
  ctx.fillText(`SYS-AUTH // ${badgeId}`, barcodeX, barcodeY + barHeights + 16);

  // DYNAMIC INDIVIDUAL SCANNABLE QR CODE GENERATOR
  const qrX = width - 170;
  const qrY = footerY;
  const qrSize = 85;

  // White Background Container for QR Code
  ctx.fillStyle = '#ffffff';
  drawRoundedRect(ctx, qrX, qrY, qrSize, qrSize, 8);
  ctx.fill();

  // Generate dynamic QR Code encoding user's verification URL payload
  try {
    const qrPayload = `https://hhgoa.com/verify?id=${encodeURIComponent(badgeId)}&name=${encodeURIComponent(name)}&role=${encodeURIComponent(stack)}&title=${encodeURIComponent(title)}`;
    
    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, qrPayload, {
      width: qrSize - 12,
      margin: 0,
      color: {
        dark: '#022c22',
        light: '#ffffff'
      }
    });

    ctx.drawImage(qrCanvas, qrX + 6, qrY + 6, qrSize - 12, qrSize - 12);
  } catch (err) {
    console.warn('QR Code generation fallback:', err);
  }

  ctx.restore();
}
