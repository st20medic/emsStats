/**
 * GraphicRenderer
 * Renders the public Lincoln EMS monthly statistic graphic onto a
 * dedicated 1080×1080 canvas. The webpage UI never appears in the PNG.
 */

import { ASSETS, CANVAS_SIZE, CATEGORIES, COLORS } from './config.js';
import {
  drawCover,
  fillRoundRect,
  formatNumber,
  loadImage,
  roundRect,
} from './canvas-utils.js';
import { drawIcon } from './icons.js';

const FONT_FILES = [
  { family: 'Montserrat', file: 'assets/fonts/Montserrat-Regular.ttf', weight: '400' },
  { family: 'Montserrat', file: 'assets/fonts/Montserrat-Medium.ttf', weight: '500' },
  { family: 'Montserrat', file: 'assets/fonts/Montserrat-SemiBold.ttf', weight: '600' },
  { family: 'Montserrat', file: 'assets/fonts/Montserrat-Bold.ttf', weight: '700' },
  { family: 'Montserrat', file: 'assets/fonts/Montserrat-ExtraBold.ttf', weight: '800' },
  { family: 'GreatVibes', file: 'assets/fonts/GreatVibes-Regular.ttf', weight: '400' },
];

export class GraphicRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.size = CANVAS_SIZE;
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
    this.images = {};
    this.ready = false;
  }

  async init() {
    await Promise.all([this.#loadFonts(), this.#loadImages()]);
    this.ready = true;
  }

  async #loadFonts() {
    const loaded = FONT_FILES.map(async (spec) => {
      const face = new FontFace(spec.family, `url(${spec.file})`, { weight: spec.weight });
      const font = await face.load();
      document.fonts.add(font);
    });
    await Promise.all(loaded);
    await document.fonts.ready;
  }

  async #loadImages() {
    const entries = Object.entries(ASSETS);
    const images = await Promise.all(
      entries.map(async ([key, src]) => {
        try {
          return [key, await loadImage(src)];
        } catch (err) {
          console.warn(err.message);
          return [key, null];
        }
      }),
    );
    this.images = Object.fromEntries(images);
  }

  render(data) {
    const ctx = this.ctx;
    const s = this.size;
    ctx.clearRect(0, 0, s, s);
    this.#drawBackground();
    this.#drawHeader();
    this.#drawMonthBanner(data);
    this.#drawPrimaryStats(data);
    this.#drawCategoryGrid(data);
    this.#drawFooter();
  }

  download(data) {
    this.render(data);
    const month = String(data.month || 'month').toLowerCase();
    const year = data.year || 'year';
    const filename = `lincoln-ems-${month}-${year}-statistics.png`;
    this.canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  }

  // --- Sections -------------------------------------------------------

  #drawBackground() {
    const { ctx, size, images } = this;
    drawCover(ctx, images.background, 0, 0, size, size);

    const overlay = ctx.createLinearGradient(0, 0, 0, size);
    overlay.addColorStop(0, 'rgba(8, 24, 56, 0.28)');
    overlay.addColorStop(0.16, 'rgba(8, 24, 56, 0.18)');
    overlay.addColorStop(0.42, 'rgba(8, 28, 62, 0.38)');
    overlay.addColorStop(0.72, 'rgba(6, 22, 50, 0.78)');
    overlay.addColorStop(1, 'rgba(5, 16, 38, 0.96)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, size, size);
  }

  #drawHeader() {
    const { ctx, size, images } = this;
    const logo = images.logo;
    const maxW = 900;
    const maxH = 174;
    if (logo) {
      const scale = Math.min(maxW / logo.width, maxH / logo.height);
      const w = logo.width * scale;
      const h = logo.height * scale;
      ctx.drawImage(logo, (size - w) / 2, 22, w, h);
    }
  }

  #drawMonthBanner(data) {
    const { ctx, size } = this;
    const x = 70;
    const y = 202;
    const w = size - 140;
    const h = 90;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 4;
    fillRoundRect(ctx, x, y, w, h, 22, COLORS.banner);
    ctx.restore();

    const monthYear = `${String(data.month || '').toUpperCase()} ${data.year || ''}`;
    ctx.fillStyle = COLORS.white;
    ctx.font = '800 40px Montserrat';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(monthYear, size / 2, y + 32);

    ctx.font = '600 18px Montserrat';
    ctx.letterSpacing = '3px';
    ctx.fillText('MONTHLY CALL STATISTICS', size / 2, y + 68);
    ctx.letterSpacing = '0px';
  }

  #drawPrimaryStats(data) {
    const { ctx, size } = this;
    const y = 308;
    const h = 124;
    const gap = 20;
    const x = 70;
    const totalW = size - 140;
    const w = (totalW - gap) / 2;
    this.#drawHeadlineCard(x, y, w, h, {
      value: data.totalCalls,
      label: 'TOTAL 911 CALLS',
      icon: 'phone',
      fill: COLORS.red,
    });
    this.#drawHeadlineCard(x + w + gap, y, w, h, {
      value: data.milesDriven,
      label: 'MILES DRIVEN',
      icon: 'highway',
      fill: COLORS.navyMid,
    });
  }

  #drawHeadlineCard(x, y, w, h, spec) {
    const ctx = this.ctx;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    fillRoundRect(ctx, x, y, w, h, 18, spec.fill);
    ctx.restore();

    drawIcon(ctx, spec.icon, x + 48, y + h / 2, 46, COLORS.white);

    ctx.fillStyle = COLORS.white;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const headline = formatNumber(spec.value);
    let size = 82;
    ctx.font = `800 ${size}px Montserrat`;
    while (ctx.measureText(headline).width > w - 118 && size > 36) {
      size -= 2;
      ctx.font = `800 ${size}px Montserrat`;
    }
    ctx.fillText(headline, x + 86, y + 76);
    ctx.font = '700 15px Montserrat';
    ctx.fillText(spec.label, x + 88, y + 104);
  }

  #drawCategoryGrid(data) {
    const { size } = this;
    const cols = 4;
    const x0 = 70;
    const y0 = 450;
    const totalW = size - 140;
    const gap = 14;
    const cardW = (totalW - gap * (cols - 1)) / cols;
    const cardH = 128;

    CATEGORIES.forEach((category, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);

      const x = x0 + col * (cardW + gap);
      const y = y0 + row * (cardH + gap);

      this.#drawCategoryCard(
        x,
        y,
        cardW,
        cardH,
        category,
        data[category.key],
      );
    });
  }

  #drawCategoryCard(x, y, w, h, category, value) {
    const ctx = this.ctx;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    fillRoundRect(ctx, x, y, w, h, 16, COLORS.white);
    ctx.restore();

    drawIcon(ctx, category.icon, x + w / 2, y + 26, 50, category.iconColor);

    ctx.fillStyle = COLORS.textNavy;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const headline = formatNumber(value);
    let size = 46;
    ctx.font = `800 ${size}px Montserrat`;
    while (ctx.measureText(headline).width > w - 20 && size > 28) {
      size -= 2;
      ctx.font = `800 ${size}px Montserrat`;
    }
    ctx.fillText(headline, x + w / 2, y + 72);

    ctx.fillStyle = COLORS.muted;
    ctx.font = '600 15px Montserrat';
    wrapCenteredLabel(ctx, category.label, x + w / 2, y + 110, w - 16, 17);
  }

  #drawFooter() {
    const { ctx, size, images } = this;
    const y = 918;
    const h = size - y;
    const footer = ctx.createLinearGradient(0, y - 30, 0, size);
    footer.addColorStop(0, 'rgba(6, 20, 44, 0)');
    footer.addColorStop(0.25, 'rgba(6, 20, 44, 0.72)');
    footer.addColorStop(1, COLORS.navyDeep);
    ctx.fillStyle = footer;
    ctx.fillRect(0, y - 30, size, h + 30);

    const map = images.wvHeart;
    const mapH = 86;
    const mapY = size - 16 - mapH;
    let mapW = mapH;
    if (map) {
      mapW = map.width * (mapH / map.height);
    }

    const cardRight = size - 70;
    const lines = ['EVERY DAY', 'MAKING A DIFFERENCE', 'SERVING LINCOLN COUNTY'];
    const capSize = 30;
    const restSize = 16;
    ctx.font = `800 ${capSize}px Montserrat`;
    const capCol = Math.max(...lines.map((line) => ctx.measureText(line[0]).width));
    const mottoWidth = Math.max(...lines.map((line) => mottoLineWidth(ctx, line, capSize, restSize, capCol)));
    const mottoGap = 34;
    const mapX = cardRight - mapW - mottoGap - mottoWidth;

    if (map) {
      ctx.drawImage(map, mapX, mapY, mapW, mapH);
    }

    ctx.fillStyle = COLORS.white;
    ctx.font = '600 31px Montserrat';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('www.lincolnems.com', (70 + mapX) / 2 - 40, mapY + mapH / 2);
    ctx.save();
    ctx.font = 'italic 400 12px Montserrat';
    ctx.fillText('"Total 911 Calls" are those calls that originated via 911', (70 + mapX) / 2 - 40, mapY + mapH / 2 + 31, mapX - 70);
    ctx.restore();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(mapX + mapW + 18, mapY + 6);
    ctx.lineTo(mapX + mapW + 18, mapY + mapH - 6);
    ctx.stroke();

    ctx.fillStyle = COLORS.white;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const mottoX = mapX + mapW + mottoGap;
    const mottoLine = 26;
    const mottoStart = mapY + (mapH - (lines.length - 1) * mottoLine) / 2 + restSize * 0.35;
    lines.forEach((line, i) => {
      drawMottoLine(ctx, line, mottoX, mottoStart + i * mottoLine, capSize, restSize, capCol);
    });
  }
}

function mottoLineWidth(ctx, line, capSize, restSize, capCol) {
  ctx.font = `700 ${restSize}px Montserrat`;
  return capCol + ctx.measureText(line.slice(1)).width;
}

function drawMottoLine(ctx, line, x, y, capSize, restSize, capCol) {
  ctx.font = `800 ${capSize}px Montserrat`;
  const capW = ctx.measureText(line[0]).width;
  ctx.fillText(line[0], x + (capCol - capW) / 2, y);
  ctx.font = `700 ${restSize}px Montserrat`;
  ctx.fillText(line.slice(1), x + capCol, y);
}

function wrapCenteredLabel(ctx, text, cx, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  const start = y - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, i) => ctx.fillText(line, cx, start + i * lineHeight));
}
