class SimpleCaptcha {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.code = '';
    this.generate();
  }

  generate() {
    this.code = Math.random().toString(36).substring(2, 8).toUpperCase();
    this.draw();
    return this.code;
  }

  draw() {
    const ctx = this.ctx;
    const width = this.canvas.width;
    const height = this.canvas.height;

    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = `rgba(${Math.random()*255},${Math.random()*255},${Math.random()*255},0.3)`;
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.lineTo(Math.random() * width, Math.random() * height);
      ctx.stroke();
    }

    ctx.font = 'bold 30px Arial';
    ctx.fillStyle = '#333';
    ctx.textBaseline = 'middle';
    
    for (let i = 0; i < this.code.length; i++) {
      ctx.save();
      const x = 20 + i * 25;
      const y = height / 2;
      const angle = (Math.random() - 0.5) * 0.4;
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillText(this.code[i], 0, 0);
      ctx.restore();
    }

    for (let i = 0; i < 30; i++) {
      ctx.fillStyle = `rgba(0,0,0,${Math.random()*0.3})`;
      ctx.fillRect(Math.random() * width, Math.random() * height, 2, 2);
    }
  }

  verify(input) {
    return input.toUpperCase() === this.code;
  }

  refresh() {
    return this.generate();
  }
}
