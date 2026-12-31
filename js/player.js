const Player = {
  mesh: null,
  speed: 0.14,
  inCar: false,

  init(scene) {
    const group = new THREE.Group();

    // Body
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.5, 1, 4, 8),
      new THREE.MeshStandardMaterial({ color: 0x6b8cff, roughness: 0.6 })
    );
    body.position.y = 1.2; body.castShadow = true;
    group.add(body);

    // Head
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xd4a574, roughness: 0.7 })
    );
    head.position.y = 2.3; head.castShadow = true;
    group.add(head);

    // Hair
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.48, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0x1a1a1a })
    );
    hair.position.y = 2.4;
    group.add(hair);

    // Arms
    const armMat = new THREE.MeshStandardMaterial({ color: 0xd4a574 });
    const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.5, 4, 8), armMat);
    armL.position.set(-0.7, 1.4, 0);
    group.add(armL);
    const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.5, 4, 8), armMat);
    armR.position.set(0.7, 1.4, 0);
    group.add(armR);

    group.position.set(0, 0, 10);
    scene.add(group);
    this.mesh = group;
  },

  update(controls, world) {
    if (this.inCar) return;
    let dx = 0, dz = 0;
    if (controls.keys['w'] || controls.keys['arrowup']) dz -= 1;
    if (controls.keys['s'] || controls.keys['arrowdown']) dz += 1;
    if (controls.keys['a'] || controls.keys['arrowleft']) dx -= 1;
    if (controls.keys['d'] || controls.keys['arrowright']) dx += 1;
    if (controls.joyActive) { dx += controls.joyDX; dz += controls.joyDY; }

    const len = Math.hypot(dx, dz);
    if (len > 0.01) {
      dx /= len; dz /= len;
      const cos = Math.cos(controls.camAngle), sin = Math.sin(controls.camAngle);
      const worldDX = dx * cos - dz * sin;
      const worldDZ = dx * sin + dz * cos;
      const nx = this.mesh.position.x + worldDX * this.speed;
      const nz = this.mesh.position.z + worldDZ * this.speed;
      if (!world.isBlocked(nx, this.mesh.position.z)) this.mesh.position.x = nx;
      if (!world.isBlocked(this.mesh.position.x, nz)) this.mesh.position.z = nz;
      this.mesh.rotation.y = Math.atan2(worldDX, worldDZ);
    }
  }
};