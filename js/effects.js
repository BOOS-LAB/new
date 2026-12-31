const Car = {
  mesh: null,
  driving: false,
  speed: 0.35,
  velocity: 0,
  maxSpeed: 0.5,

  init(scene) {
    const group = new THREE.Group();

    // Body
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.8, 4),
      new THREE.MeshStandardMaterial({ color: 0xff2bd6, roughness: 0.4, metalness: 0.5 })
    );
    body.position.y = 0.8; body.castShadow = true;
    group.add(body);

    // Cabin
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.7, 2),
      new THREE.MeshStandardMaterial({ color: 0x222233, roughness: 0.3, metalness: 0.6 })
    );
    cabin.position.set(0, 1.5, -0.2);
    group.add(cabin);

    // Wheels
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
    const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 12);
    [[-1.1, 0.4, 1.3], [1.1, 0.4, 1.3], [-1.1, 0.4, -1.3], [1.1, 0.4, -1.3]]
      .forEach(([x, y, z]) => {
        const w = new THREE.Mesh(wheelGeo, wheelMat);
        w.rotation.z = Math.PI / 2;
        w.position.set(x, y, z);
        group.add(w);
      });

    group.position.set(10, 0, 10);
    scene.add(group);
    this.mesh = group;
  },

  update(controls, player, world) {
    if (!this.mesh) return;
    const dP = Math.hypot(player.mesh.position.x - this.mesh.position.x,
                          player.mesh.position.z - this.mesh.position.z);

    // Show interact button when near car
    if (dP < 3 && !player.inCar) {
      UI.showActionBtn();
    } else if (!player.inCar) {
      UI.hideActionBtn();
    }

    if (!this.driving) return;

    // Drive controls
    let accel = 0, steer = 0;
    if (controls.keys['w'] || controls.keys['arrowup']) accel += 1;
    if (controls.keys['s'] || controls.keys['arrowdown']) accel -= 1;
    if (controls.keys['a'] || controls.keys['arrowleft']) steer -= 1;
    if (controls.keys['d'] || controls.keys['arrowright']) steer += 1;
    if (controls.joyActive) {
      accel += -controls.joyDY;
      steer += controls.joyDX;
    }

    this.velocity += accel * 0.02;
    this.velocity *= 0.96;
    this.velocity = Math.max(-this.maxSpeed, Math.min(this.maxSpeed, this.velocity));

    this.mesh.rotation.y -= steer * 0.04 * (Math.abs(this.velocity) > 0.05 ? 1 : 0);

    const forwardX = Math.sin(this.mesh.rotation.y) * this.velocity;
    const forwardZ = Math.cos(this.mesh.rotation.y) * this.velocity;
    const nx = this.mesh.position.x + forwardX;
    const nz = this.mesh.position.z + forwardZ;
    if (!world.isBlocked(nx, this.mesh.position.z)) this.mesh.position.x = nx;
    if (!world.isBlocked(this.mesh.position.x, nz)) this.mesh.position.z = nz;
  },

  toggleDrive(player) {
    if (!this.driving) {
      // Enter car
      this.driving = true;
      player.inCar = true;
      player.mesh.visible = false;
      UI.showCarHud();
      UI.hideActionBtn();
      beep(600, 0.1);
    } else {
      // Exit car
      this.driving = false;
      player.inCar = false;
      player.mesh.visible = true;
      player.mesh.position.set(
        this.mesh.position.x + 3,
        0,
        this.mesh.position.z
      );
      UI.hideCarHud();
      beep(500, 0.1);
    }
  }
};