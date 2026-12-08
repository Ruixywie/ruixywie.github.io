"use strict";

function path(ctx, points) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
}

function dot(ctx, x, y, radius, fill) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function gradient(ctx, width, height, first, last) {
  const fill = ctx.createLinearGradient(0, 0, width, height);
  fill.addColorStop(0, first);
  fill.addColorStop(1, last);
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, width, height);
}

function diagramBox(ctx, x, y, width, height, fill, stroke, label, fontSize) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 8);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#234154";
  ctx.font = "600 " + fontSize + "px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + width / 2, y + height / 2);
}

function moeArt(ctx, w, h) {
  gradient(ctx, w, h, "#f3f5f7", "#e9edf0");

  const boxWidth = w * .155;
  const boxHeight = h * .22;
  const top = h * .19;
  const routerWidth = w * .31;
  const routerTop = h * .57;
  const boxes = [.125, .375, .625, .875];

  ctx.strokeStyle = "#7c9cae";
  ctx.lineWidth = 1.5;
  for (const position of boxes) {
    path(ctx, [[w * position, top + boxHeight], [w * .5, routerTop]]);
    ctx.stroke();
  }

  const labelSize = Math.min(w * .034, 18);
  boxes.forEach((position, index) => {
    diagramBox(ctx, w * position - boxWidth / 2, top, boxWidth, boxHeight, "#dce8ee", "#6e91a4", "E" + (index + 1), labelSize);
  });
  diagramBox(ctx, (w - routerWidth) / 2, routerTop, routerWidth, boxHeight, "#dce8ee", "#6e91a4", "MoE Router", labelSize);
}

function pipelineArt(ctx, w, h) {
  gradient(ctx, w, h, "#edf5f2", "#dcebe7");

  const height = h * .26;
  const width = w * .22;
  const top = (h - height) / 2;
  const center = h / 2;
  const starts = [w * .09, w * .39, w * .69];

  ctx.lineWidth = 1.6;
  ctx.strokeStyle = "#789b90";
  for (let index = 0; index < starts.length - 1; index++) {
    path(ctx, [[starts[index] + width, center], [starts[index + 1], center]]);
    ctx.stroke();
  }

  const fontSize = Math.min(w * .036, 18);
  ["数据源", "清洗", "入库"].forEach((label, index) => {
    diagramBox(ctx, starts[index], top, width, height, "#f4faf7", "#779b90", label, fontSize);
  });
}

function builderArt(ctx, w, h) {
  gradient(ctx, w, h, "#f3f5f7", "#e9edf0");

  const width = w * .30;
  const height = h * .25;
  const y = h * .335;
  const left = w * .1;
  const right = w * .6;
  const centerY = y + height / 2;
  const labelSize = Math.min(w * .042, 22);

  path(ctx, [[left + width, centerY], [right, centerY]]);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "#8c9eaa";
  ctx.stroke();
  dot(ctx, w * .5, centerY, 3.5, "#7290a0");
  diagramBox(ctx, left, y, width, height, "#dce8f1", "#7296b0", "Builder", labelSize);
  diagramBox(ctx, right, y, width, height, "#dcece5", "#7b9f93", "Player", labelSize);
}

function tile(ctx, x, y, scale, height, colors) {
  const side = scale * .51;
  const top = [[x, y - height - side], [x + scale, y - height], [x, y - height + side], [x - scale, y - height]];
  const [north, east, south, west] = top;
  const faces = [
    [west, south, [x, y + side], [x - scale, y]],
    [south, east, [x + scale, y], [x, y + side]],
    [north, east, south, west],
  ];
  faces.forEach((face, index) => {
    path(ctx, face);
    ctx.closePath();
    ctx.fillStyle = colors[index];
    ctx.fill();
    ctx.strokeStyle = "#3a646847";
    ctx.lineWidth = .65;
    ctx.stroke();
  });
}

function gameArt(ctx, w, h) {
  gradient(ctx, w, h, "#dcf1ef", "#b4d9d8");
  const s = Math.min(w / 14.5, h / 8.7);
  const platform = ["#8ca69c", "#738f85", "#c1d7ca"];
  const raised = ["#508d85", "#39736f", "#83bbae"];
  const mint = ["#81ab67", "#598854", "#b8d58d"];

  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 6; col++) {
      const x = w * .5 + (col - row) * s;
      const y = h * .50 + (col + row - 5) * s * .51;
      tile(ctx, x, y, s, s * .38, platform);
    }
  }

  const blocks = [
    {row: 0, col: 2, height: 1.55, colors: raised},
    {row: 1, col: 2, height: 1.55, colors: raised},
    {row: 2, col: 2, height: .82, colors: raised},
    {row: 1, col: 4, height: .8, colors: mint},
    {row: 2, col: 4, height: 1.1, colors: mint},
    {row: 4, col: 1, height: .73, colors: raised},
    {row: 4, col: 3, height: .8, colors: ["#a98867", "#916d4e", "#dfc19b"]},
  ];
  blocks.sort((a, b) => a.row + a.col - b.row - b.col);
  for (const block of blocks) {
    const x = w * .5 + (block.col - block.row) * s;
    const y = h * .50 + (block.col + block.row - 5) * s * .51 - s * .38;
    tile(ctx, x, y, s * .82, s * block.height, block.colors);
  }
}

function networkArt(ctx, w, h) {
  gradient(ctx, w, h, "#ecf6f1", "#d1ebe2");
  const scale = Math.min(w / 2.3, h);
  const centers = [[-.61, .17], [-.44, -.21], [-.23, .03], [.08, -.23], [.17, .19], [.47, .04], [.63, -.2]];
  const links = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [2, 4], [3, 4], [3, 5], [4, 5], [5, 6], [3, 6]];
  const points = centers.map(([x, y]) => [w * .5 + x * scale, h * .51 + y * scale]);

  for (let x = 10; x < w; x += 14) {
    for (let y = 10; y < h; y += 14) dot(ctx, x, y, .75, "#68a6963d");
  }
  ctx.lineWidth = 1.35;
  ctx.strokeStyle = "#438f82a8";
  for (const [a, b] of links) {
    path(ctx, [points[a], points[b]]);
    ctx.stroke();
  }

  points.forEach(([x, y], i) => {
    const radius = scale * (i === 2 || i === 5 ? .086 : .06);
    dot(ctx, x, y, radius * 1.6, "#72b8a344");
    dot(ctx, x, y, radius * 1.22, "#dff5eb");
    dot(ctx, x, y, radius, i % 3 === 2 ? "#346e66" : "#72af9f");
    dot(ctx, x, y, radius * .35, "#f4fff8");
  });
}

function retinaArt(ctx, w, h) {
  gradient(ctx, w, h, "#f8ecee", "#edd5df");
  const x = w * .5;
  const y = h * .5;
  const r = h * .366;

  ctx.strokeStyle = "#a75d864c";
  ctx.lineWidth = 1;
  for (const scale of [1.12, 1.28]) {
    ctx.beginPath();
    ctx.arc(x, y, r * scale, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  const fill = ctx.createRadialGradient(x + r * .38, y - r * .15, r * .02, x, y, r);
  fill.addColorStop(0, "#ffb99b");
  fill.addColorStop(.39, "#d88191");
  fill.addColorStop(.76, "#984b73");
  fill.addColorStop(1, "#663654");
  ctx.fillStyle = fill;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);

  const originX = x + r * .32;
  const originY = y - r * .1;
  for (let i = 0; i < 12; i++) {
    const angle = i / 12 * Math.PI * 2;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.quadraticCurveTo(originX + r * dx * .54 + r * dy * .34, originY + r * dy * .54 - r * dx * .34, originX + r * dx * 1.35, originY + r * dy * 1.35);
    ctx.strokeStyle = i % 3 === 0 ? "#5027437a" : "#602a5160";
    ctx.lineWidth = i % 3 === 0 ? 1.7 : .9;
    ctx.stroke();
  }

  for (let i = 0; i < 150; i++) {
    const dx = Math.sin(i * 69.49);
    const dy = Math.sin(i * 17.11);
    dot(ctx, x + dx * r, y + dy * r, .85, "#ffdbc329");
  }
  ctx.restore();

  ctx.strokeStyle = "#a75d8663";
  for (const side of [-1, 1]) {
    const edge = x + side * r * 1.53;
    path(ctx, [[edge, y], [edge + side * w * .15, y]]);
    ctx.stroke();
    dot(ctx, edge, y, 2.4, "#a66283");
  }
}

function mriArt(ctx, w, h) {
  gradient(ctx, w, h, "#eef0f9", "#dde4f3");

  const font = Math.min(w * .034, 17);
  const boxHeight = h * .23;
  const left = w * .075;
  const shared = w * .36;
  const right = w * .72;
  const mid = h * .5;
  const top = h * .29;
  const bottom = h * .71;

  ctx.strokeStyle = "#7b8da7";
  ctx.lineWidth = 1.6;
  for (const points of [
    [[left + w * .21, mid], [shared, mid]],
    [[shared + w * .27, mid], [w * .675, mid], [w * .675, top], [right, top]],
    [[w * .675, mid], [w * .675, bottom], [right, bottom]],
  ]) {
    path(ctx, points);
    ctx.stroke();
  }

  const box = (x, y, width, label, fill) => {
    diagramBox(ctx, x, y - boxHeight / 2, width, boxHeight, fill, "#8094ad", label, font);
  };
  box(left, mid, w * .21, "3D MRI", "#f4f6fc");
  box(shared, mid, w * .27, "共享编码器", "#dce7f4");
  box(right, top, w * .21, "病灶分割", "#e0ecf6");
  box(right, bottom, w * .21, "FLAIR 合成", "#ece4f2");
}

function organizationArt(ctx, w, h) {
  gradient(ctx, w, h, "#edf4f3", "#dbece8");
  const font = Math.min(w * .037, 19);
  const width = w * .24;
  const height = h * .25;
  const y = (h - height) / 2;
  const labels = ["线下采集", "组织记忆", "承诺跟进"];
  const starts = [w * .08, w * .38, w * .68];

  ctx.strokeStyle = "#74968e";
  ctx.lineWidth = 1.7;
  path(ctx, [[starts[0] + width, h / 2], [starts[2], h / 2]]);
  ctx.stroke();

  labels.forEach((label, index) => {
    diagramBox(ctx, starts[index], y, width, height, ["#f1f8f6", "#d4e9e3", "#f1f8f6"][index], "#779d93", label, font);
  });
}

function companionArt(ctx, w, h) {
  gradient(ctx, w, h, "#f7eff3", "#e9dcec");
  const width = w * .62;
  const height = h * .60;
  const x = (w - width) / 2;
  const y = (h - height) / 2;
  const line = "#b195a9";

  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 10);
  ctx.fillStyle = "#f9f2f7";
  ctx.fill();
  ctx.strokeStyle = line;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  path(ctx, [[x, y + height * .20], [x + width, y + height * .20]]);
  ctx.stroke();

  for (let index = 0; index < 3; index++) {
    dot(ctx, x + width * (.065 + index * .048), y + height * .10, height * .022, line);
  }

  dot(ctx, x + width * .26, y + height * .60, height * .24, "#dfc9e1");
  dot(ctx, x + width * .26 - height * .065, y + height * .58, height * .023, "#785976");
  dot(ctx, x + width * .26 + height * .065, y + height * .58, height * .023, "#785976");

  ctx.strokeStyle = "#ad8aa8";
  ctx.lineWidth = Math.max(height * .055, 2.5);
  ctx.lineCap = "round";
  for (const [row, length] of [[.44, .32], [.58, .37], [.72, .22]]) {
    path(ctx, [[x + width * .48, y + height * row], [x + width * (.48 + length), y + height * row]]);
    ctx.stroke();
  }
}

function distributedArt(ctx, w, h) {
  gradient(ctx, w, h, "#edf2fa", "#dce8f2");
  const font = Math.min(w * .038, 19);
  const height = h * .22;
  const upper = h * .31;
  const lower = h * .72;
  const centers = [w * .20, w * .50, w * .80];

  ctx.strokeStyle = "#7894aa";
  ctx.lineWidth = 1.6;
  for (const center of centers) {
    path(ctx, [[w * .50, upper + height / 2], [center, lower - height / 2]]);
    ctx.stroke();
  }

  diagramBox(ctx, w * .35, upper - height / 2, w * .30, height, "#d5e5f2", "#7695ae", "云端内核", font);
  ["桌面端", "聊天端", "设备节点"].forEach((label, index) => {
    diagramBox(ctx, centers[index] - w * .115, lower - height / 2, w * .23, height, "#eff5fa", "#7695ae", label, font);
  });
}

const illustrations = {
  moe: moeArt,
  pipeline: pipelineArt,
  game: gameArt,
  builder: builderArt,
  network: networkArt,
  retina: retinaArt,
  mri: mriArt,
  organization: organizationArt,
  companion: companionArt,
  distributed: distributedArt,
};

function initializeArt() {
  const observer = new ResizeObserver(entries => {
    for (const {target: canvas, contentRect} of entries) {
      const {width, height} = contentRect;
      if (!width || !height) continue;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      const context = canvas.getContext("2d");
      if (!context) continue;
      context.scale(density, density);
      illustrations[canvas.dataset.art](context, width, height);
    }
  });

  document.querySelectorAll("canvas[data-art]").forEach(canvas => observer.observe(canvas));
}
