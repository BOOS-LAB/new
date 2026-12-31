const Collectibles = {
  hearts: [],
  total: 5,

  init(scene) {
    const heartShape = new THREE.Shape();
    heartShape.moveTo(0, 0.5);
    heartShape.bezierCurveTo(0, 1, -0.5, 1, -0.5, 0.5);
    heartShape.bezierCurveTo(-0.5, 0, 0, -0.3, 0, -0.5);
    heartShape.bezierCurveTo(0, -0.3, 0.5, 0, 0.5, 0.5);
    heartShape.bezierCurveTo(0.5, 1, 0, 1, 0, 0.5);

    const heartGeo = new THREE.ExtrudeGeometry(heartShape, {
      depth: 0.2, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1
    });
    const heartMat = new THREE.MeshStandardMaterial({
      color: 0xff5c8a, emissive: 0xff5c8a, emissiveIntensity: 0.5
    });

    const positions = [
      [-20, -10], [20, 10], [-10, 20], [25, -15], [-30, 15]
    ];

    positions.forEach(([x, z]) => {
      const h = new THREE.Mesh(heartGeo, heartMat);
      h.position.set(x, 1.5, z);
      h.scale.set(0.8, 0.8, 0.8);
      h.rotation.x = Math.PI;
      h.castShadow = true;
      h.userData = { collected: false, baseY: 1.5 };
      scene.add(h);
      this.hearts.push(h);
    });
  },

  update(playerPos) {
    this.hearts.forEach(h => {
      if (!h.userData.collected) {
        const d = Math.hypot(playerPos.x - h.position.x, playerPos.z - h.position.z);
        if (d < 1.8) {
          h.userData.collected = true;
          h.visible = false;
          UI.hearts++;
          UI.updateHUD();
          beep(880, 0.1, 'sine', 0.06);
        }
      }
    });
  },

  animate(now) {
    this.hearts.forEach(h => {
      if (!h.userData.collected) {
        h.position.y = h.userData.baseY + Math.sin(now * 0.002) * 0.3;
        h.rotation.y = now * 0.001;
      }
    });
  }
};