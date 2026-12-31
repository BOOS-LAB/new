const World = {
  buildings: [],
  scene: null,

  init(scene) {
    this.scene = scene;

    // Ground
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x1a2a3a, roughness: 0.9 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Roads
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x2a2a3a, roughness: 0.8 });
    const road1 = new THREE.Mesh(new THREE.PlaneGeometry(200, 12), roadMat);
    road1.rotation.x = -Math.PI / 2; road1.position.y = 0.01;
    scene.add(road1);
    const road2 = new THREE.Mesh(new THREE.PlaneGeometry(12, 200), roadMat);
    road2.rotation.x = -Math.PI / 2; road2.position.y = 0.01;
    scene.add(road2);

    // Road lines
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffd166 });
    for (let i = -90; i <= 90; i += 12) {
      const l = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.4), lineMat);
      l.rotation.x = -Math.PI / 2; l.position.set(i, 0.02, 0);
      scene.add(l);
      const l2 = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 4), lineMat);
      l2.rotation.x = -Math.PI / 2; l2.position.set(0, 0.02, i);
      scene.add(l2);
    }

    // Buildings
    const colors = [0x3a4a5a, 0x4a3a5a, 0x2a4a3a, 0x5a3a4a, 0x4a4a3a, 0x3a3a5a];
    const cityBuildings = [
      [-30, -30, 12, 20, 12, 0],
      [30, -30, 12, 24, 12, 1],
      [-30, 30, 12, 16, 12, 2],
      [30, 30, 12, 22, 12, 3],
      [-15, -35, 10, 14, 10, 4],
      [15, -35, 10, 18, 10, 5],
      [-15, 35, 10, 12, 10, 0],
      [15, 35, 10, 20, 10, 1],
      [-45, 0, 10, 26, 10, 2],
      [45, 0, 10, 16, 10, 3],
      [0, -45, 12, 22, 12, 4],
      [0, 45, 12, 18, 12, 5],
    ];
    cityBuildings.forEach(([x, z, w, h, d, ci]) => {
      this.makeBuilding(x, z, w, h, d, colors[ci]);
    });

    // Trees
    const treePositions = [
      [-20, -10], [20, -10], [-20, 10], [20, 10],
      [-40, -40], [40, -40], [-40, 40], [40, 40],
      [-10, -20], [10, 20], [-50, 20], [50, -20],
      [-25, 0], [25, 0], [0, -25], [0, 25]
    ];
    treePositions.forEach(([x, z]) => this.makeTree(x, z));

    // Street lights
    [[-15, 0], [15, 0], [0, -15], [0, 15], [-30, -15], [30, 15]]
      .forEach(([x, z]) => this.makeLight(x, z));
  },

  makeBuilding(x, z, w, h, d, color) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0.1 });
    const b = new THREE.Mesh(geo, mat);
    b.position.set(x, h / 2, z);
    b.castShadow = true; b.receiveShadow = true;
    this.scene.add(b);

    // Windows
    const winMat = new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xffd166, emissiveIntensity: 0.6 });
    const rows = Math.floor(h / 3);
    const cols = Math.floor(w / 2.5);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (Math.random() > 0.5) {
          const win = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), winMat);
          win.position.set(x - w/2 + 1.5 + c * 2.5, 2 + r * 3, z + d/2 + 0.01);
          this.scene.add(win);
          const win2 = win.clone();
          win2.position.z = z - d/2 - 0.01;
          win2.rotation.y = Math.PI;
          this.scene.add(win2);
        }
      }
    }
    this.buildings.push({ x, z, w, h, d });
  },

  makeTree(x, z) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.4, 2),
      new THREE.MeshStandardMaterial({ color: 0x3a2a1a })
    );
    trunk.position.set(x, 1, z); trunk.castShadow = true;
    this.scene.add(trunk);
    const leaves = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0x2a5a3a })
    );
    leaves.position.set(x, 3.2, z); leaves.castShadow = true;
    this.scene.add(leaves);
    const leaves2 = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0x2a5a3a })
    );
    leaves2.position.set(x + 0.8, 3.8, z + 0.5);
    this.scene.add(leaves2);
  },

  makeLight(x, z) {
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 5),
      new THREE.MeshStandardMaterial({ color: 0x555555 })
    );
    pole.position.set(x, 2.5, z);
    this.scene.add(pole);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.4, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xffd166 })
    );
    bulb.position.set(x, 5.2, z);
    this.scene.add(bulb);
    const light = new THREE.PointLight(0xffd166, 0.8, 15);
    light.position.set(x, 5, z);
    this.scene.add(light);
  },

  isBlocked(x, z) {
    for (const b of this.buildings) {
      if (x > b.x - b.w/2 - 0.8 && x < b.x + b.w/2 + 0.8 &&
          z > b.z - b.d/2 - 0.8 && z < b.z + b.d/2 + 0.8) return true;
    }
    if (Math.abs(x) > 95 || Math.abs(z) > 95) return true;
    return false;
  }
};