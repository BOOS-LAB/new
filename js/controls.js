const Controls = {
  keys: {},
  joyActive: false,
  joyDX: 0,
  joyDY: 0,
  camAngle: 0,
  camPitch: 0.3,
  mouseDown: false,
  lastX: 0,
  lastY: 0,

  init(renderer) {
    window.addEventListener('keydown', e => {
      this.keys[e.key.toLowerCase()] = true;
      if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase())) e.preventDefault();
    });
    window.addEventListener('keyup', e => { this.keys[e.key.toLowerCase()] = false; });

    // Joystick
    const joystick = document.getElementById('joystick');
    const knob = document.getElementById('joystickKnob');
    const joyStart = e => { this.joyActive = true; e.preventDefault(); joyMove(e); };
    const joyMove = e => {
      if (!this.joyActive) return;
      const t = e.touches ? e.touches[0] : e;
      const r = joystick.getBoundingClientRect();
      let dx = t.clientX - (r.left + r.width/2);
      let dy = t.clientY - (r.top + r.height/2);
      const max = r.width/2 - 25;
      const d = Math.hypot(dx, dy);
      if (d > max) { dx = dx/d * max; dy = dy/d * max; }
      knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      this.joyDX = dx / max; this.joyDY = dy / max;
    };
    const joyEnd = () => {
      this.joyActive = false; this.joyDX = 0; this.joyDY = 0;
      knob.style.transform = 'translate(-50%,-50%)';
    };
    joystick.addEventListener('touchstart', joyStart, { passive: false });
    joystick.addEventListener('touchmove', joyMove, { passive: false });
    joystick.addEventListener('touchend', joyEnd);
    joystick.addEventListener('mousedown', joyStart);
    window.addEventListener('mousemove', joyMove);
    window.addEventListener('mouseup', joyEnd);

    // Camera orbit
    renderer.domElement.addEventListener('mousedown', e => {
      this.mouseDown = true; this.lastX = e.clientX; this.lastY = e.clientY;
    });
    window.addEventListener('mouseup', () => this.mouseDown = false);
    window.addEventListener('mousemove', e => {
      if (!this.mouseDown) return;
      this.camAngle -= (e.clientX - this.lastX) * 0.005;
      this.camPitch = Math.max(0.1, Math.min(0.7, this.camPitch + (e.clientY - this.lastY) * 0.003));
      this.lastX = e.clientX; this.lastY = e.clientY;
    });
  }
};