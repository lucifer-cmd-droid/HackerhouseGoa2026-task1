/**
 * Canvas Renderer Engine for HH Goa 2026 Builder Studio
 * Aesthetic: Vintage Tropical Postcard
 * Palette: Cream paper, dark forest green, coral pink, gold, and sun-faded warm tones.
 * Content: vintage postcard stamps, crest emblem, palm wreath, pink Goan house, scooter, boat, and layered tropical border.
 * High-resolution canvas output for pixel-perfect PNG downloads.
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

function drawVintagePaperTexture(ctx, width, height) {
  ctx.fillStyle = '#f3e2c5';
  ctx.fillRect(0, 0, width, height);

  const radial = ctx.createRadialGradient(width * 0.45, height * 0.35, 0, width * 0.45, height * 0.35, width * 0.9);
  radial.addColorStop(0, 'rgba(255,255,255,0)');
  radial.addColorStop(0.8, 'rgba(255,255,255,0)');
  radial.addColorStop(1, 'rgba(255,255,255,0.04)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = 'rgba(90, 52, 12, 0.03)';
  for (let i = 0; i < 400; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const radius = Math.random() * 1.2;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  for (let i = 0; i < 10; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const length = 80 + Math.random() * 120;
    const angle = Math.random() * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function drawLeaf(ctx, x, y, angle, scale = 1, color = '#1f3d28') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(20, -12, 56, -6, 74, -2);
  ctx.bezierCurveTo(56, 6, 20, 18, 0, 0);
  ctx.fill();
  ctx.restore();
}

function drawFlower(ctx, x, y, size, fill, center = '#f3d6a1') {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = fill;
  for (let i = 0; i < 5; i++) {
    ctx.rotate((Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(size * 0.2, size * 0.5, size * 0.25, size * 0.9);
    ctx.quadraticCurveTo(-size * 0.15, size * 0.78, 0, 0);
    ctx.fill();
  }
  ctx.fillStyle = center;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFloralBorder(ctx, width, height) {
  const inner = 36;
  ctx.fillStyle = '#163e2a';
  drawRoundedRect(ctx, 0, 0, width, height, 48);
  ctx.fill();

  ctx.fillStyle = '#f4e3c8';
  drawRoundedRect(ctx, inner, inner, width - inner * 2, height - inner * 2, 28);
  ctx.fill();

  const clusters = [
    { x: 80, y: 80, scale: 1.1 },
    { x: width - 80, y: 80, scale: 0.95 },
    { x: 80, y: height - 80, scale: 1.05 },
    { x: width - 80, y: height - 80, scale: 1.1 }
  ];

  clusters.forEach((cluster, idx) => {
    const baseColor = idx % 2 === 0 ? '#1d472f' : '#24583a';
    drawLeaf(ctx, cluster.x, cluster.y, -0.85, cluster.scale, baseColor);
    drawLeaf(ctx, cluster.x - 24, cluster.y + 14, -0.35, cluster.scale * 0.9, '#2f6a45');
    drawLeaf(ctx, cluster.x + 20, cluster.y - 8, 0.45, cluster.scale * 0.8, '#356e4a');
    drawFlower(ctx, cluster.x - 18, cluster.y + 36, 22, '#c84d56');
    drawFlower(ctx, cluster.x + 38, cluster.y + 18, 18, '#d88d5f');
  });

  const edgeClusters = [
    { x: 250, y: 42, s: 0.8 },
    { x: width - 250, y: 42, s: 0.85 },
    { x: 250, y: height - 42, s: 0.85 },
    { x: width - 250, y: height - 42, s: 0.8 }
  ];

  edgeClusters.forEach((item) => {
    drawLeaf(ctx, item.x, item.y, 1.1, item.s, '#2f613f');
    drawLeaf(ctx, item.x + 12, item.y + 28, 0.4, item.s * 0.85, '#3b7b51');
    drawFlower(ctx, item.x + 36, item.y + 2, 16, '#f16565');
  });

  ctx.strokeStyle = '#7b6a43';
  ctx.lineWidth = 6;
  drawRoundedRect(ctx, inner + 8, inner + 8, width - (inner + 8) * 2, height - (inner + 8) * 2, 22);
  ctx.stroke();
}

function drawHeaderStamp(ctx, width) {
  const tagW = 320;
  const tagH = 56;
  const tagX = width / 2 - tagW / 2;
  const tagY = 28;
  ctx.fillStyle = '#9b1d1d';
  ctx.beginPath();
  ctx.moveTo(tagX, tagY);
  ctx.lineTo(tagX + tagW - 24, tagY);
  ctx.lineTo(tagX + tagW, tagY + tagH / 2);
  ctx.lineTo(tagX + tagW - 24, tagY + tagH);
  ctx.lineTo(tagX, tagY + tagH);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#f5d2b8';
  ctx.font = '700 26px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('HH GOA 2026', tagX + tagW / 2 - 10, tagY + tagH / 2);

  ctx.fillStyle = '#f5d2b8';
  ctx.beginPath();
  ctx.moveTo(tagX + 20, tagY + tagH / 2 + 10);
  ctx.lineTo(tagX + 30, tagY + tagH / 2 - 8);
  ctx.lineTo(tagX + 40, tagY + tagH / 2 + 12);
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = '#f5d2b8';
  ctx.fillRect(tagX + tagW / 2 - 4, tagY + 10, 8, tagH - 20);
}

function drawLeftStamp(ctx) {
  const x = 56;
  const y = 58;
  const w = 180;
  const h = 110;
  ctx.fillStyle = '#f8e8d2';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#816136';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  ctx.font = '700 14px "JetBrains Mono", monospace';
  ctx.fillStyle = '#3f2d1b';
  ctx.fillText('GOA INDIA', x + 14, y + 26);
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('28-31 OCT 2026', x + 14, y + 52);
  ctx.fillStyle = '#3f2d1b';
  ctx.strokeStyle = '#3f2d1b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x + w - 26, y + 20, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillText('GOA', x + w - 46, y + 24);
}

function drawCircleStamp(ctx, width) {
  const r = 58;
  const x = width - 68;
  const y = 82;
  ctx.fillStyle = '#eef1df';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5f6f3c';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#5a5a3c';
  ctx.font = '700 12px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('BUILD', x, y - 8);
  ctx.fillText('IN GOA', x, y + 12);
}

function drawSignpost(ctx, x, y) {
  ctx.fillStyle = '#5c4227';
  ctx.fillRect(x - 12, y, 24, 180);
  const labels = ['BUILD', 'SHIP', 'REPEAT'];
  labels.forEach((label, idx) => {
    const barY = y + idx * 54;
    ctx.fillStyle = '#be8c51';
    ctx.beginPath();
    ctx.moveTo(x - 90, barY);
    ctx.lineTo(x + 90, barY);
    ctx.lineTo(x + 84, barY + 36);
    ctx.lineTo(x - 90, barY + 36);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2f2c23';
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(label, x - 72, barY + 24);
  });
}

function drawPinkHouse(ctx, x, y) {
  ctx.fillStyle = '#f2b6c5';
  ctx.fillRect(x, y, 120, 90);
  ctx.fillStyle = '#d17b8c';
  ctx.beginPath();
  ctx.moveTo(x - 10, y);
  ctx.lineTo(x + 60, y - 44);
  ctx.lineTo(x + 130, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5c4234';
  ctx.fillRect(x + 28, y + 28, 28, 40);
  ctx.fillStyle = '#f7dad1';
  ctx.fillRect(x + 14, y + 34, 18, 18);
  ctx.fillRect(x + 84, y + 34, 18, 18);
}

function drawScooter(ctx, x, y) {
  ctx.fillStyle = '#d1718c';
  ctx.beginPath();
  ctx.arc(x + 10, y + 34, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 72, y + 34, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4d6e2';
  ctx.fillRect(x + 12, y + 24, 54, 14);
  ctx.fillRect(x + 56, y + 10, 22, 8);
  ctx.fillStyle = '#5b3b3d';
  ctx.fillRect(x + 30, y + 12, 24, 6);
}

function drawBoat(ctx, x, y) {
  ctx.fillStyle = '#7d404f';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 120, y);
  ctx.lineTo(x + 100, y + 28);
  ctx.lineTo(x + 20, y + 28);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f0cf9b';
  ctx.fillRect(x + 44, y - 18, 10, 22);
  ctx.fillRect(x + 62, y - 22, 10, 26);
}

function drawBadgeTitle(ctx, width) {
  ctx.fillStyle = '#21412f';
  ctx.font = '900 42px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HACKER HOUSE 2026', width / 2, 160);

  ctx.fillStyle = '#d2b75f';
  ctx.fillRect(width / 2 - 214, 178, 428, 34);
  ctx.fillStyle = '#3c2c1a';
  ctx.font = '700 16px "JetBrains Mono", monospace';
  ctx.fillText('STUDENT FOUNDER & AI RESEARCHER', width / 2, 199);
}

function drawBeachBagSection(ctx, width, height) {
  const sectionX = 76;
  const sectionY = 420;
  const sectionW = 510;
  const sectionH = 130;
  ctx.fillStyle = '#fff3d4';
  drawRoundedRect(ctx, sectionX, sectionY, sectionW, sectionH, 20);
  ctx.fill();
  ctx.strokeStyle = '#ad8b4d';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, sectionX, sectionY, sectionW, sectionH, 20);
  ctx.stroke();

  ctx.fillStyle = '#3c2a1f';
  ctx.font = '700 16px "JetBrains Mono", monospace';
  ctx.fillText('BEACH BAG', sectionX + 24, sectionY + 32);

  const icons = [
    { label: 'COCONUT', x: sectionX + 28, color: '#8f4f2f' },
    { label: 'VS CODE', x: sectionX + 198, color: '#567faa' },
    { label: 'AI MODELS', x: sectionX + 368, color: '#8c5c8d' }
  ];

  icons.forEach((item, index) => {
    const itemX = item.x;
    const itemY = sectionY + 58;
    ctx.fillStyle = '#f8e4c1';
    drawRoundedRect(ctx, itemX, itemY, 110, 46, 14);
    ctx.fill();
    ctx.strokeStyle = '#d8b478';
    ctx.stroke();

    if (index === 0) {
      ctx.fillStyle = item.color;
      ctx.beginPath();
      ctx.arc(itemX + 22, itemY + 24, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f7d7a0';
      ctx.beginPath();
      ctx.arc(itemX + 18, itemY + 22, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(itemX + 26, itemY + 26, 16, 4);
    }
    if (index === 1) {
      ctx.fillStyle = item.color;
      ctx.beginPath();
      ctx.moveTo(itemX + 20, itemY + 16);
      ctx.lineTo(itemX + 34, itemY + 24);
      ctx.lineTo(itemX + 20, itemY + 32);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(itemX + 34, itemY + 16);
      ctx.lineTo(itemX + 48, itemY + 24);
      ctx.lineTo(itemX + 34, itemY + 32);
      ctx.closePath();
      ctx.fill();
    }
    if (index === 2) {
      ctx.fillStyle = item.color;
      ctx.fillRect(itemX + 18, itemY + 18, 22, 10);
      ctx.fillStyle = '#f8e4c1';
      ctx.fillRect(itemX + 24, itemY + 22, 10, 4);
      ctx.fillRect(itemX + 36, itemY + 18, 6, 14);
    }

    ctx.fillStyle = '#3c2a1f';
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(item.label, itemX, itemY + 68);
  });
}

function drawShippingSection(ctx, width) {
  const x = 76;
  const y = 556;
  ctx.fillStyle = '#d6b85c';
  drawRoundedRect(ctx, x, y, 330, 42, 12);
  ctx.fill();
  ctx.fillStyle = '#3c2a1f';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('CURRENTLY SHIPPING', x + 18, y + 26);
  ctx.fillStyle = '#2a2a1f';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText('BUILDING THE FUTURE', x + 18, y + 45);
}

function drawBarcodeSection(ctx, width, height, badgeId) {
  const x = width - 380;
  const y = height - 176;
  const w = 260;
  const h = 98;
  ctx.fillStyle = '#f8e6c2';
  drawRoundedRect(ctx, x, y, w, h, 18);
  ctx.fill();
  ctx.strokeStyle = '#8c6c3f';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, x, y, w, h, 18);
  ctx.stroke();

  const barX = x + 18;
  const barY = y + 20;
  const barWidths = [4, 8, 5, 9, 4, 12, 7, 3, 10, 6, 4, 8, 5, 12];
  ctx.fillStyle = '#3b2c1e';
  let offset = barX;
  barWidths.forEach((bw) => {
    ctx.fillRect(offset, barY, bw, 44);
    offset += bw + 6;
  });

  ctx.fillStyle = '#3b2c1e';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('BUILDER ID', x + 18, y + 76);
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.fillText(badgeId, x + 18, y + 96);
}

function drawFooterBanner(ctx, width, height) {
  const text = '#FRAMEINGOA';
  ctx.fillStyle = 'rgba(62, 42, 19, 0.14)';
  drawRoundedRect(ctx, width / 2 - 280, height - 50, 560, 38, 22);
  ctx.fill();
  ctx.fillStyle = '#6e4a22';
  ctx.font = '700 20px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(text, width / 2, height - 24);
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
 * Render Format B: Builder ID Card (1200x630px) with vintage tropical postcard styling
 */
export function renderFormatBCanvas(canvas, imgElement, options = {}) {
  const {
    name = 'Selvamani',
    stack = 'AI Researcher // Rust',
    title = 'Student Founder & AI Researcher',
    badgeId = 'HHG-2026-5466'
  } = options;

  const width = 1200;
  const height = 630;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);

  drawVintagePaperTexture(ctx, width, height);
  drawFloralBorder(ctx, width, height);
  drawHeaderStamp(ctx, width);
  drawLeftStamp(ctx);
  drawCircleStamp(ctx, width);
  drawBadgeTitle(ctx, width);

  const centerX = width / 2;
  const centerY = 330;

  ctx.save();
  for (let i = 0; i < 18; i += 1) {
    const angle = (i / 18) * Math.PI * 2;
    const radius = 178 + Math.sin(i * 1.1) * 6;
    const leafX = centerX + Math.cos(angle) * radius;
    const leafY = centerY + Math.sin(angle) * radius;
    drawLeaf(ctx, leafX, leafY, angle + Math.PI / 2, 0.6, i % 2 === 0 ? '#1f4a2d' : '#2b633f');
  }
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, centerY, 116, 0, Math.PI * 2);
  ctx.fillStyle = '#d4a25c';
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#5b3d21';
  ctx.stroke();

  ctx.fillStyle = '#3d2315';
  ctx.font = '900 104px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('HH', centerX, centerY + 10);
  ctx.restore();

  drawSignpost(ctx, 124, 228);
  drawPinkHouse(ctx, 846, 236);
  drawScooter(ctx, 822, 418);
  drawBoat(ctx, 944, 468);

  ctx.fillStyle = '#3c2d1f';
  ctx.font = '800 34px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(name.toUpperCase(), centerX, 440);

  ctx.fillStyle = '#5b432d';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillText(stack.toUpperCase(), centerX, 468);

  ctx.fillStyle = 'rgba(60, 46, 31, 0.28)';
  drawRoundedRect(ctx, centerX - 322, 490, 644, 90, 18);
  ctx.fill();

  ctx.strokeStyle = '#5b3d21';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, centerX - 322, 490, 644, 90, 18);
  ctx.stroke();

  ctx.fillStyle = '#3d2315';
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('BADGE ID', centerX - 300, 516);
  ctx.fillText('LOCATION', centerX - 300, 548);

  ctx.font = '800 26px "Space Grotesk", sans-serif';
  ctx.fillText(badgeId, centerX - 300, 542);
  ctx.fillText('GOA, INDIA • OCT 2026', centerX - 300, 576);

  ctx.fillStyle = '#3c2d1f';
  ctx.textAlign = 'right';
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.fillText(title.toUpperCase(), centerX + 300, 536);
  ctx.fillText('POSTCARD PASS', centerX + 300, 570);

  ctx.restore();
}
