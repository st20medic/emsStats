/**
 * Canvas icons for the generated graphic.
 * Drawn in a 24×24 viewBox so they stay consistent without image files.
 */

function paint(ctx, color, draw) {
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  draw();
}

function heart(ctx, color) {
  paint(ctx, color, () => {
    ctx.beginPath();
    ctx.moveTo(12, 20.4);
    ctx.bezierCurveTo(10.2, 18.8, 4.2, 14.4, 4.2, 9.6);
    ctx.bezierCurveTo(4.2, 6.7, 6.4, 4.6, 9.2, 4.6);
    ctx.bezierCurveTo(10.8, 4.6, 12, 5.4, 12, 5.4);
    ctx.bezierCurveTo(12, 5.4, 13.2, 4.6, 14.8, 4.6);
    ctx.bezierCurveTo(17.6, 4.6, 19.8, 6.7, 19.8, 9.6);
    ctx.bezierCurveTo(19.8, 14.4, 13.8, 18.8, 12, 20.4);
    ctx.closePath();
    ctx.fill();
  });
}

function lungs(ctx, color) {
  paint(ctx, color, () => {
    ctx.beginPath();
    ctx.moveTo(11.2, 4.2);
    ctx.bezierCurveTo(10.4, 4.2, 4.2, 6.2, 4.2, 13);
    ctx.bezierCurveTo(4.2, 18.2, 7.6, 20.4, 10.4, 17.6);
    ctx.lineTo(11.2, 8);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(12.8, 4.2);
    ctx.bezierCurveTo(13.6, 4.2, 19.8, 6.2, 19.8, 13);
    ctx.bezierCurveTo(19.8, 18.2, 16.4, 20.4, 13.6, 17.6);
    ctx.lineTo(12.8, 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(11.2, 3.4, 1.6, 6.2);
  });
}

function bandage(ctx, color) {
  paint(ctx, color, () => {
    ctx.save();
    ctx.translate(12, 12);
    ctx.rotate(-Math.PI / 4);
    roundRectPath(ctx, -9, -3.4, 18, 6.8, 3.2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    roundRectPath(ctx, -3.1, -3.4, 6.2, 6.8, 1.2);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(-1.1, -1.1, 0.7, 0, Math.PI * 2);
    ctx.arc(1.1, -1.1, 0.7, 0, Math.PI * 2);
    ctx.arc(-1.1, 1.1, 0.7, 0, Math.PI * 2);
    ctx.arc(1.1, 1.1, 0.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function fall(ctx, color) {
  paint(ctx, color, () => {
    ctx.save();
    ctx.translate(12.5, 11.5);
    ctx.rotate(0.55);
    ctx.beginPath();
    ctx.arc(0, -6.2, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-0.2, -3.8);
    ctx.lineTo(-0.6, 2.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-0.4, -2.2);
    ctx.lineTo(-4.4, 0.6);
    ctx.moveTo(-0.4, -2.2);
    ctx.lineTo(3.6, -0.2);
    ctx.moveTo(-0.6, 2.4);
    ctx.lineTo(-3.8, 6.4);
    ctx.moveTo(-0.6, 2.4);
    ctx.lineTo(3.2, 6.2);
    ctx.stroke();
    ctx.restore();
  });
}

function brain(ctx, color) {
  paint(ctx, color, () => {
    ctx.beginPath();
    ctx.moveTo(12, 4.4);
    ctx.bezierCurveTo(7.2, 4.4, 4.2, 7.6, 4.2, 11.6);
    ctx.bezierCurveTo(4.2, 16.6, 7.6, 19.8, 12, 19.8);
    ctx.bezierCurveTo(16.4, 19.8, 19.8, 16.6, 19.8, 11.6);
    ctx.bezierCurveTo(19.8, 7.6, 16.8, 4.4, 12, 4.4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(12, 5.2);
    ctx.lineTo(12, 19);
    ctx.moveTo(7.2, 9.2);
    ctx.bezierCurveTo(9.4, 9.6, 9.6, 12, 7.4, 13.2);
    ctx.moveTo(16.8, 9.2);
    ctx.bezierCurveTo(14.6, 9.6, 14.4, 12, 16.6, 13.2);
    ctx.stroke();
  });
}

function droplet(ctx, color) {
  paint(ctx, color, () => {
    ctx.beginPath();
    ctx.moveTo(12, 3.2);
    ctx.bezierCurveTo(12, 3.2, 5.2, 10.8, 5.2, 15);
    ctx.bezierCurveTo(5.2, 18.8, 8.2, 21.2, 12, 21.2);
    ctx.bezierCurveTo(15.8, 21.2, 18.8, 18.8, 18.8, 15);
    ctx.bezierCurveTo(18.8, 10.8, 12, 3.2, 12, 3.2);
    ctx.closePath();
    ctx.fill();
  });
}

function heartPulse(ctx, color) {
  heart(ctx, color);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(6.2, 12);
  ctx.lineTo(8.6, 12);
  ctx.lineTo(10.2, 8.6);
  ctx.lineTo(12.4, 15.6);
  ctx.lineTo(14.2, 12);
  ctx.lineTo(17.8, 12);
  ctx.stroke();
}

function pill(ctx, color) {
  paint(ctx, color, () => {
    ctx.save();
    ctx.translate(12, 12);
    ctx.rotate(-0.7);
    roundRectPath(ctx, -8.4, -3.3, 16.8, 6.6, 3.3);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, -3.3, 8.4, 6.6);
    ctx.restore();
  });
}

function collision(ctx, color) {
  paint(ctx, color, () => {
    ctx.beginPath();
    ctx.moveTo(4, 14);
    ctx.lineTo(6.2, 9.2);
    ctx.lineTo(10.4, 9.2);
    ctx.lineTo(12.2, 14);
    ctx.closePath();
    ctx.fill();
    roundRectPath(ctx, 3.2, 13.4, 10, 4.2, 1);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(6, 17.8, 1.5, 0, Math.PI * 2);
    ctx.arc(10.6, 17.8, 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(12.6, 12.4);
    ctx.lineTo(14.6, 8.2);
    ctx.lineTo(18.8, 8.2);
    ctx.lineTo(20.8, 12.4);
    ctx.closePath();
    ctx.fill();
    roundRectPath(ctx, 12, 11.8, 9.6, 4.2, 1);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(14.6, 16.2, 1.5, 0, Math.PI * 2);
    ctx.arc(19.2, 16.2, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });
}

function ellipsis(ctx, color) {
  paint(ctx, color, () => {
    ctx.beginPath();
    ctx.arc(6, 12, 2.1, 0, Math.PI * 2);
    ctx.arc(12, 12, 2.1, 0, Math.PI * 2);
    ctx.arc(18, 12, 2.1, 0, Math.PI * 2);
    ctx.fill();
  });
}

/** Side-profile head with a medical cross — Behavioral Health. */
function mentalHealth(ctx, color) {
  paint(ctx, color, () => {
    // Head silhouette facing right
    ctx.beginPath();
    ctx.moveTo(5.2, 16.8);
    ctx.bezierCurveTo(5.2, 11.2, 7.4, 4.2, 12.4, 4.2);
    ctx.bezierCurveTo(16.8, 4.2, 19.2, 7.4, 19.2, 10.6);
    ctx.bezierCurveTo(19.2, 12.4, 18.4, 13.6, 17.2, 14.2);
    ctx.lineTo(16.2, 15.4);
    ctx.lineTo(16.6, 17.2);
    ctx.bezierCurveTo(16.8, 18.6, 16.2, 20.2, 14.6, 20.6);
    ctx.lineTo(9.4, 20.6);
    ctx.bezierCurveTo(7.2, 20.4, 5.2, 19, 5.2, 16.8);
    ctx.closePath();
    ctx.fill();

    // White medical cross
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(11.1, 8.4, 1.8, 6.2);
    ctx.fillRect(9, 10.6, 6, 1.8);
  });
}

/** Small group of people — Public Assists. */
function publicAssist(ctx, color) {
  paint(ctx, color, () => {
    // Left person
    ctx.beginPath();
    ctx.arc(6.2, 7.6, 2.3, 0, Math.PI * 2);
    ctx.fill();
    roundRectPath(ctx, 3.2, 10.6, 6, 8.4, 2.4);
    ctx.fill();

    // Right person
    ctx.beginPath();
    ctx.arc(17.8, 7.6, 2.3, 0, Math.PI * 2);
    ctx.fill();
    roundRectPath(ctx, 14.8, 10.6, 6, 8.4, 2.4);
    ctx.fill();

    // Center person (foreground)
    ctx.beginPath();
    ctx.arc(12, 6.6, 2.7, 0, Math.PI * 2);
    ctx.fill();
    roundRectPath(ctx, 8.4, 10, 7.2, 9.4, 2.6);
    ctx.fill();
  });
}

/** Medical bag with white cross — Other Medical. */
function medicalBag(ctx, color) {
  paint(ctx, color, () => {
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(8, 7.6);
    ctx.lineTo(8, 5.4);
    ctx.bezierCurveTo(8, 4, 9.4, 3.2, 12, 3.2);
    ctx.bezierCurveTo(14.6, 3.2, 16, 4, 16, 5.4);
    ctx.lineTo(16, 7.6);
    ctx.stroke();

    roundRectPath(ctx, 3.4, 7.2, 17.2, 13.4, 2.6);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(11, 10, 2, 7.4);
    ctx.fillRect(8.3, 12.7, 7.4, 2);
  });
}

/** Six-point EMS Star of Life silhouette — Other EMS Responses. */
function starOfLife(ctx, color) {
  paint(ctx, color, () => {
    const cx = 12;
    const cy = 12;
    const outer = 9.6;
    const inner = 4.2;
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const aOuter = -Math.PI / 2 + (i * Math.PI) / 3;
      const aInner = aOuter + Math.PI / 6;
      const ox = cx + Math.cos(aOuter) * outer;
      const oy = cy + Math.sin(aOuter) * outer;
      const ix = cx + Math.cos(aInner) * inner;
      const iy = cy + Math.sin(aInner) * inner;
      if (i === 0) ctx.moveTo(ox, oy);
      else ctx.lineTo(ox, oy);
      ctx.lineTo(ix, iy);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(11.15, 6.2, 1.7, 11.6);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(12, 8.4);
    ctx.bezierCurveTo(14.6, 8.4, 15.2, 11.2, 13.2, 12.2);
    ctx.bezierCurveTo(11.4, 13, 10.6, 14.6, 12.8, 16.4);
    ctx.stroke();
  });
}

function phone(ctx, color) {
  paint(ctx, color, () => {
    ctx.beginPath();
    ctx.moveTo(7.2, 3.8);
    ctx.bezierCurveTo(6.4, 3.8, 5.4, 4.6, 5.6, 6.2);
    ctx.bezierCurveTo(6.4, 14.8, 9.2, 18.4, 17.8, 19.2);
    ctx.bezierCurveTo(19.4, 19.4, 20.2, 18.2, 20.2, 17.2);
    ctx.lineTo(17.4, 14.6);
    ctx.bezierCurveTo(16.6, 14.6, 15.6, 15.2, 14.8, 15.6);
    ctx.bezierCurveTo(12.2, 14.2, 10.4, 12.2, 9.2, 9.4);
    ctx.bezierCurveTo(9.8, 8.6, 10.4, 7.4, 10.4, 6.6);
    ctx.closePath();
    ctx.fill();
  });
}

function highway(ctx, color) {
  paint(ctx, color, () => {
    ctx.beginPath();
    ctx.moveTo(7.2, 3.2);
    ctx.lineTo(16.8, 3.2);
    ctx.lineTo(20.6, 20.8);
    ctx.lineTo(3.4, 20.8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = color === '#FFFFFF' || color === '#fff' ? '#12315C' : '#FFFFFF';
    ctx.fillRect(11.1, 5, 1.8, 3.2);
    ctx.fillRect(11.1, 10.2, 1.8, 3.2);
    ctx.fillRect(11.1, 15.4, 1.8, 3.2);
  });
}

function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

const ICONS = {
  heart,
  lungs,
  bandage,
  fall,
  brain,
  droplet,
  heartPulse,
  pill,
  collision,
  ellipsis,
  mentalHealth,
  publicAssist,
  medicalBag,
  starOfLife,
  phone,
  highway,
};

/** Draw a named icon centered at (cx, cy). */
export function drawIcon(ctx, name, cx, cy, size, color) {
  const fn = ICONS[name];
  if (!fn) return;
  ctx.save();
  ctx.translate(cx - size / 2, cy - size / 2);
  ctx.scale(size / 24, size / 24);
  fn(ctx, color);
  ctx.restore();
}
