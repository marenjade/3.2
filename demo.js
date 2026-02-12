const tileSize = 200;

function setup() {
  createCanvas(600, 600);
  noLoop();
}

function createTile(originX, originY) {
  push(); 
  translate(originX, originY);

  noStroke();
  fill(255, 210, 220);
  rect(0, 0, 200, 200);

  noFill();
  stroke(79, 111, 100);
  strokeWeight(5);
  dashedLine(0, 100, 200, 100, 10);
  dashedLine(100, 0, 100, 200, 10);

  noStroke();
  fill(255, 100, 0, 240);
  circle(100, 100, 75);
  fill(255, 70, 10, 200);
  circle(100, 100, 30);

  fill(255, 182, 193, 240);
  circle(100, 50, 50);
  circle(50, 100, 50);
  circle(150, 100, 50);
  circle(100, 150, 50);
  circle(65, 65, 50);
  circle(135, 135, 50);
  circle(135, 65, 50);
  circle(65, 135, 50);

  noStroke();
  fill(79, 111, 100, 140);
  circle(25, 25, 25);
  circle(175, 25, 25);
  circle(25, 175, 25);
  circle(175, 175, 25);

  stroke(190, 70, 100, 150);
  strokeWeight(5);
  line(100, 100, 150, 50);
  line(100, 100, 150, 75);

  noStroke();
  fill(190, 70, 100, 150);
  circle(120, 60, 10);
  circle(150, 100, 10);
  circle(155, 85, 10);

  pop();
}

function draw() {
  background(220);

 
  for (let y = 0; y < 600; y += tileSize) {
    for (let x = 0; x < 600; x += tileSize) {
      createTile(x, y);
    }
  }
}

function dashedLine(x1, y1, x2, y2, dashLength) {
  let distance = dist(x1, y1, x2, y2);
  let dashes = distance / dashLength;

  for (let i = 0; i < dashes; i += 2) {
    let startX = lerp(x1, x2, i / dashes);
    let startY = lerp(y1, y2, i / dashes);
    let endX = lerp(x1, x2, (i + 1) / dashes);
    let endY = lerp(y1, y2, (i + 1) / dashes);
    line(startX, startY, endX, endY);
  }
}
