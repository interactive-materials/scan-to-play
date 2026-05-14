const CODE_PATTERNS = [
  212222,
  222122,
  222221,
  121223,
  121322,
  131222,
  122213,
  122312,
  132212,
  221213,
  221312,
  231212,
  112232,
  122132,
  122231,
  113222,
  123122,
  123221,
  223211,
  221132,
  221231,
  213212,
  223112,
  312131,
  311222,
  321122,
  321221,
  312212,
  322112,
  322211,
  212123,
  212321,
  232121,
  111323,
  131123,
  131321,
  112313,
  132113,
  132311,
  211313,
  231113,
  231311,
  112133,
  112331,
  132131,
  113123,
  113321,
  133121,
  313121,
  211331,
  231131,
  213113,
  213311,
  213131,
  311123,
  311321,
  331121,
  312113,
  312311,
  332111,
  314111,
  221411,
  431111,
  111224,
  111422,
  121124,
  121421,
  141122,
  141221,
  112214,
  112412,
  122114,
  122411,
  142112,
  142211,
  241211,
  221114,
  413111,
  241112,
  134111,
  111242,
  121142,
  121241,
  114212,
  124112,
  124211,
  411212,
  421112,
  421211,
  212141,
  214121,
  412121,
  111143,
  111341,
  131141,
  114113,
  114311,
  411113,
  411311,
  113141,
  114131,
  311141,
  411131,
  211412,
  211214,
  211232,
  233111,
];

const CODE_START = 211232;
const CODE_STOP = 2331112;

const generateCode = (id) => {
  if (id > 0 && id < 100) {
    const checkSum = (105 + id * 1) % 103;
    const codeValue = `${CODE_START}${CODE_PATTERNS[id]}${CODE_PATTERNS[checkSum]}${CODE_STOP}`;
    const codeArray = [];
    for (let i = 0; i < codeValue.length; i++) {
      codeArray.push(+codeValue[i]);
    }
    console.log(`Code generated: ${codeValue}`);
    return codeArray;
  } else {
    console.log(`${id} is not a number between 1 and 99 inclusive`);
    return undefined;
  }
}

const drawFrame = (x, y, w, h, r, _strokeWeight, _stroke, _fill) => {
  const w2 = w / 2;
  const h2 = h / 2;
  push();
  translate(x, y);
  strokeWeight(_strokeWeight);
  fill(_fill);
  stroke(_stroke);
  rect(-w2, -h2, w, h, r);
  // rect(-w2 + r, -h2, w - 2 * r, h);
  // rect(-w2, -h2 + r, w, h - 2 * r);
  // stroke(_stroke);
  // arc(-w2 + r, -h2 + r, r * 2, r * 2, PI, PI * 1.5); // top-left
  // arc(w2 - r, -h2 + r, r * 2, r * 2, PI * 1.5, 0); // top-right
  // arc(w2 - r, h2 - r, r * 2, r * 2, 0, PI * 0.5); // bottom-right
  // arc(-w2 + r, h2 - r, r * 2, r * 2, PI * 0.5, PI); // bottom-left
  // noFill();
  // line(-w2 + r, -h2, w2 - r, -h2); // top line
  // line(-w2 + r, h2, w2 - r, h2); // bottom line
  // line(-w2, -h2 + r, -w2, h2 - r); // left line
  // line(w2, -h2 + r, w2, h2 - r); // right line
  pop();
}

function extractLastTwoCharacters(inputString) {
  if (inputString.length >= 2) {
    return inputString.slice(-2);
  } else {
    return inputString;
  }
}

class BarcodeButton {
  constructor(_id, _glitchLayers, _glitchChance, _glitchInterval, _glitchDuration, _glitchTimeout, _glitchShift, _sfx, _vol) {
    this.id = _id;
    this.code = generateCode(this.id);
    this.codeWidth = this.code.reduce((a, b) => a + b, 0);
    this.timestamp = millis() + 3000;
    this.glitchValues = [];
    for (let i = 0; i < _glitchLayers; i++) {
      this.glitchValues.push(0);
    }
    this.glitchChance = _glitchChance;
    this.glitchInterval = _glitchInterval;
    this.glitchDuration = _glitchDuration;
    this.glitchTimeout = _glitchTimeout;
    this.glitchTimeoutTimestamp = 0;
    this.glitchDurMin = _glitchDuration * 0.5;
    this.glitchDurMax = _glitchDuration * 1.0;
    this.glitchShift = _glitchShift;

    this.clickAnim = new FeedbackContainer("ripple", 150);

    if (_sfx) {
      this.sfx = _sfx;
      if (_vol) {
        this.sfx.setVolume(_vol);
      }
    }
  }

  display(x, y, w, h, _fill) {
    if (millis() - this.timestamp > this.glitchInterval || millis() - this.glitchTimeoutTimestamp > this.glitchTimeout) {
      if (random() < this.glitchChance) {
        if (this.sfx) {
          this.sfx.play();
        }
        for (let j = 0; j < this.glitchValues.length; j++) {
          this.glitchValues[j] = random() > this.glitchChance ? random(-this.glitchShift, this.glitchShift) : 0;
        }
        this.glitchDuration = random(this.glitchDurMin, this.glitchDurMax);
        this.glitchTimeoutTimestamp = millis();
      }
      this.timestamp = millis();
    } else if (millis() - this.timestamp > this.glitchDuration) {
      for (let j = 0; j < this.glitchValues.length; j++) {
        this.glitchValues[j] = 0;
      }
    }

    const gap = w / this.codeWidth;
    for (let j = 0; j < this.glitchValues.length; j++) {
      let xOffset = -w / 2;
      let yOffset = -h / 2;
      for (let i = 0; i < this.code.length; i++) {
        const barWidth = this.code[i] * gap;
        const barHeight = h / this.glitchValues.length;
        const barX = x + xOffset + this.glitchValues[j] * random(0.7, 1.0);
        const barY = y + yOffset + barHeight * j;
        if (i % 2 === 0) {
          fill(_fill);
        } else {
          fill(255);
        }
        noStroke();
        rect(barX, barY, barWidth, barHeight + 1);
        xOffset += barWidth;
      }
    }

    this.clickAnim.display(x, y, w, _fill);
  }
}

class FeedbackContainer {
  constructor(_type, _duration) {
    this.type = _type;
    this.duration = _duration;
    this.timestamp = -_duration;
  }

  trigger(_sfx) {
    this.timestamp = millis();
    if (_sfx) {
      _sfx.play();
    }
  }

  display(_x, _y, _size, uiColor) {
    if (millis() - this.timestamp < this.duration) {
      const t = (millis() - this.timestamp) / this.duration;
      switch (this.type) {
        case "stars":
          const a = t > 0.9 ? (1 - t) / 0.1 : 1.0;
          for (let i = 0; i < 7; i++) {
            const x = _x + pow(t, 0.5) * _size * 3.0 * cos(i * TWO_PI / 7);
            const y = _y + pow(t, 0.5) * _size * 3.0 * sin(i * TWO_PI / 7);
            const rotation = pow(t, 0.5) * TWO_PI;
            push();
            translate(x, y);
            rotate(rotation + i * TWO_PI / 7);
            const c = color(uiColor);
            drawPolygon(_size * pow(t, 0.25), 10, 0.55, `rgba(${red(c)}, ${green(c)}, ${blue(c)}, ${a})`, _size * 0.2, `white`);
            pop();
          }
          break;
        case "ripple":
          push();
          translate(_x, _y);
          noFill();
          stroke(uiColor);
          strokeWeight(_size * 0.05);
          circle(0, 0, _size * pow((1 - t), 0.5));
          pop();
          break;
      }
    }
  }
}

function drawPolygon(radius, npoints, pinch, _stroke, _strokeWeight, _fill) {
  let angle = TWO_PI / npoints;
  beginShape();
  strokeWeight(_strokeWeight);
  stroke(_stroke);
  fill(_fill);
  let counter = 0;
  for (let a = 0; a < TWO_PI; a += angle) {
    const p = counter % 2 === 0 ? pinch : 1;
    const sx = cos(a) * radius * p;
    const sy = sin(a) * radius * p;
    vertex(sx, sy);
    counter++;
  }
  endShape(CLOSE);
}

function calcSizeRef(_w, _h) {
  return min(_w, _h);
}

function calcUiOffset(_w, _h) {
  if (_w > _h) {
    return { x: (_w - _h) / 2, y: 0 };
  } else {
    return { x: 0, y: (_h - _w) / 2 };
  }
}

class ExitButton {
  constructor() {
    this.btn = new BarcodeButton(99, 5, 0.2, 800, 500, 5000, 2);
  }

  display(_orientation, _x, _y, _w, _h, _fill) {
    push();
    translate(_x, _y);
    if (_orientation === "vertical") {
      rotate(-HALF_PI);
    }
    textAlign(CENTER, TOP);
    textSize(round(_h * 0.6));
    fill(_fill);
    text("E X I T", 0, _h * -0.3);
    this.btn.display(0, _h * 1.0, _w, _h, _fill);
    pop();
  }
}