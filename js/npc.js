const NPC = {
  mesh: null,
  met: false,
  dialogueIndex: 0,
  dialogue: [
    "Sat sri akal! Main Sohniye — Punjab se. 🌸",
    "Tum Shubh ho? YouTube live chat wale? 😄",
    "Mujhe yaad hai... Manzil series ke baad tumne apne channel pe live kiya tha!",
    "Phir email diya, Google Chat pe baat hui, Instagram pe bhi... ❤️",
    "Aaj New Year 2027 hai — tum yahan aa gaye! 🎉"
  ],
  interval: null,

  init(scene) {
    const group = new THREE.Group();

    // Dress
    const dress = new THREE.Mesh(
      new THREE.ConeGeometry(0.8, 1.6, 8),
      new THREE.MeshStandardMaterial({ color: 0xff8fb1, roughness: 0.6 })
    );
    dress.position.y = 0.9; dress.castShadow = true;
    group.add(dress);

    // Head
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xf5c8a0, roughness: 0.7 })
    );
    head.position.y = 2.0; head.castShadow = true;
    group.add(head);

    // Hair
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 16, 16, 0, Math.PI * 2, 0, Math.PI / 1.8),
      new THREE.MeshStandardMaterial({ color: 0x2a1a0a })
    );
    hair.position.y = 2.1;
    group.add(hair);

    const strandMat = new THREE.MeshStandardMaterial({ color: 0x2a1a0a });
    const strandGeo = new THREE.CylinderGeometry(0.1, 0.1, 1.2, 8);
    const strandL = new THREE.Mesh(strandGeo, strandMat);
    strandL.position.set(-0.4, 1.6, 0);
    group.add(strandL);
    const strandR = new THREE.Mesh(strandGeo, strandMat);
    strandR.position.set(0.4, 1.6, 0);
    group.add(strandR);

    // Glow
    const aura = new THREE.PointLight(0xff8fb1, 1.5, 8);
    aura.position.y = 1.5;
    group.add(aura);

    // Name sprite
    const nameCanvas = document.createElement('canvas');
    nameCanvas.width = 256; nameCanvas.height = 64;
    const nctx = nameCanvas.getContext('2d');
    nctx.fillStyle = 'rgba(0,0,0,0.6)';
    nctx.fillRect(0, 0, 256, 64);
    nctx.font = 'bold 32px Poppins';
    nctx.fillStyle = '#ff8fb1';
    nctx.textAlign = 'center';
    nctx.fillText('Sohniye 🌸', 128, 42);
    const nameTex = new THREE.CanvasTexture(nameCanvas);
    const nameSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: nameTex, transparent: true }));
    nameSprite.scale.set(4, 1, 1);
    nameSprite.position.y = 3.5;
    group.add(nameSprite);

    group.position.set(35, 0, -35);
    scene.add(group);
    this.mesh = group;
  },

  update(playerPos, now) {
    if (!this.mesh) return;
    this.mesh.position.y = Math.sin(now * 0.002) * 0.1;

    const dS = Math.hypot(playerPos.x - this.mesh.position.x, playerPos.z - this.mesh.position.z);
    if (dS < 3 && !this.met) {
      this.startTalk();
    }
  },

  startTalk() {
    this.met = true;
    this.dialogueIndex = 0;
    UI.showDialogue('Sohniye 🌸', this.dialogue[0]);
    beep(700, 0.08, 'sine', 0.04);

    this.interval = setInterval(() => {
      this.dialogueIndex++;
      if (this.dialogueIndex < this.dialogue.length) {
        UI.showDialogue('Sohniye 🌸', this.dialogue[this.dialogueIndex]);
        beep(700, 0.08, 'sine', 0.04);
      } else {
        clearInterval(this.interval);
        setTimeout(() => {
          UI.hideDialogue();
          UI.showWin();
          [523, 659, 784, 1047].forEach((f, i) =>
            setTimeout(() => beep(f, 0.2, 'triangle', 0.07), i * 140));
        }, 1800);
      }
    }, 3000);
  }
};