export function createBadge(elements) {
  const { canvas, status, hero, badgeStage, header, onContact } = elements;
  let disposed = false,
    stageVisible = true,
    raf = 0;
  const cleaners = [];
  const abort = new AbortController();
  const listen = (target, type, handler, options) =>
    target.addEventListener(
      type,
      handler,
      typeof options === "boolean"
        ? { capture: options, signal: abort.signal }
        : { ...options, signal: abort.signal },
    );
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    abort.abort();
    cancelAnimationFrame(raf);
    cleaners.reverse().forEach((clean) => clean());
    delete document.body.dataset.badgeCursor;
  };
  async function initialize() {
    try {
      // Load the graphics engine only when the homepage badge mounts.
      const [THREE, CANNON] = await Promise.all([
        import("three"),
        import("cannon-es"),
      ]);
      if (disposed) return;
      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
      });
      cleaners.push(() => {
        renderer.dispose();
        renderer.forceContextLoss();
      });
      renderer.setClearColor(0x060419, 0);
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      const scene = new THREE.Scene(),
        camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.set(0, 0, 15);
      scene.add(new THREE.HemisphereLight(0xc9d1e1, 0x17151c, 1.5));
      const key = new THREE.DirectionalLight(0xe3e8ff, 2.2);
      key.position.set(-4, 6, 8);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xffd7a2, 1.4);
      rim.position.set(5, 1, -3);
      scene.add(rim);
      const fill = new THREE.PointLight(0xffead4, 7, 30);
      fill.position.set(0, -3, 6);
      scene.add(fill);
      // Procedural studio softboxes provide specular reflections without an HDR asset.
      const studio = new THREE.Scene();
      studio.background = new THREE.Color("#16161d");
      function softbox(w, h, x, y, z, color) {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
        );
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        studio.add(m);
      }
      softbox(5, 9, -6, 3, 5, 0xffffff);
      softbox(2, 8, 6, 1, 2, 0xbcd9ff);
      softbox(8, 2, 0, 6, -3, 0xffffff);
      const pmrem = new THREE.PMREMGenerator(renderer),
        env = pmrem.fromScene(studio, 0.02);
      cleaners.push(() => env.dispose());
      cleaners.push(() => {
        const geometries = new Set(),
          materials = new Set(),
          textures = new Set();
        scene.traverse((object) => {
          if (object.geometry) geometries.add(object.geometry);
          for (const material of Array.isArray(object.material)
            ? object.material
            : object.material
              ? [object.material]
              : []) {
            materials.add(material);
            for (const value of Object.values(material))
              if (value?.isTexture) textures.add(value);
          }
        });
        textures.forEach((t) => t.dispose());
        materials.forEach((m) => m.dispose());
        geometries.forEach((g) => g.dispose());
      });
      scene.environment = env.texture;
      scene.environmentIntensity = 0.55;
      pmrem.dispose();
      studio.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -15, 0) });
      world.solver.iterations = 24;
      world.solver.tolerance = 0.00001;
      const segmentCount = 12,
        length = 1.85,
        segmentLength = length / segmentCount,
        width = 2.48,
        height = 3.52,
        attachY = height / 2 + 0.43;
      let anchorY = 4.5,
        targetYaw = 0,
        drag = null,
        hoverGrab = null,
        hoverArmed = true,
        previousTime = 0;
      const rope = [];
      for (let i = 0; i <= segmentCount; i++) {
        const b = new CANNON.Body({
          mass: i === 0 ? 0 : 0.055,
          shape: new CANNON.Sphere(0.035),
          linearDamping: 0.65,
          angularDamping: 0.8,
          collisionFilterGroup: 0,
          collisionFilterMask: 0,
        });
        b.position.set(0, anchorY - i * segmentLength, 0);
        world.addBody(b);
        rope.push(b);
        if (i)
          world.addConstraint(
            new CANNON.DistanceConstraint(rope[i - 1], b, segmentLength, 1e5),
          );
      }
      const badge = new CANNON.Body({
        mass: 1.2,
        shape: new CANNON.Box(new CANNON.Vec3(width / 2, height / 2, 0.055)),
        linearDamping: 0.3,
        angularDamping: 0.65,
        collisionFilterGroup: 0,
        collisionFilterMask: 0,
      });
      badge.position.set(0, anchorY - length - attachY, 0);
      world.addBody(badge);
      world.addConstraint(
        new CANNON.PointToPointConstraint(
          rope[segmentCount],
          new CANNON.Vec3(),
          badge,
          new CANNON.Vec3(0, attachY, 0),
          1e5,
        ),
      );
      const grabBody = new CANNON.Body({
        mass: 0,
        type: CANNON.Body.KINEMATIC,
        collisionFilterGroup: 0,
        collisionFilterMask: 0,
      });
      world.addBody(grabBody);
      function roundedShape(w, h, r) {
        const s = new THREE.Shape(),
          x = -w / 2,
          y = -h / 2;
        s.moveTo(x + r, y);
        s.lineTo(x + w - r, y);
        s.quadraticCurveTo(x + w, y, x + w, y + r);
        s.lineTo(x + w, y + h - r);
        s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h);
        s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r);
        s.quadraticCurveTo(x, y, x + r, y);
        return s;
      }
      const card = new THREE.Group();
      scene.add(card);
      const shell = new THREE.Mesh(
        new THREE.ExtrudeGeometry(roundedShape(width, height, 0.17), {
          depth: 0.065,
          bevelEnabled: true,
          bevelSegments: 4,
          steps: 1,
          bevelSize: 0.035,
          bevelThickness: 0.025,
          curveSegments: 12,
        }),
        new THREE.MeshPhysicalMaterial({
          color: 0x333640,
          metalness: 0.65,
          roughness: 0.4,
          clearcoat: 0.35,
          clearcoatRoughness: 0.35,
        }),
      );
      shell.position.z = -0.033;
      card.add(shell);
      const frontGroup = new THREE.Group(),
        backGroup = new THREE.Group();
      frontGroup.position.z = 0.061;
      backGroup.position.z = -0.062;
      backGroup.rotation.y = Math.PI;
      card.add(frontGroup, backGroup);
      const contacts = [
        ["Contact", "Send a message", "/contact"],
        ["GitHub", "github.com/artvader", "https://github.com/artvader"],
        [
          "LinkedIn",
          "Art Jazmines",
          "https://www.linkedin.com/in/art-jazmines-877a574",
        ],
      ];
      const contactRowGap = 156,
        contactRowHeight = 132;
      const fonts = [
        ["Lato", "/assets/fonts/Lato-Regular.woff2"],
        ["Koulen", "/assets/fonts/Koulen-Regular.woff2"],
        ["Lekton", "/assets/fonts/Lekton-Regular.woff2"],
      ];
      await Promise.all(
        fonts.map(async ([name, url]) => {
          try {
            const font = new FontFace(name, `url(${url})`);
            await font.load();
            document.fonts.add(font);
          } catch {
            /* Keep system fallback on font CDN failure. */
          }
        }),
      );
      // Chest-up crop from the full-body front view, which includes both shoulders.
      if (disposed) return;
      const portrait = new Image();
      portrait.src = "/assets/portfolio/image-e0d79f5fd93c.jpg";
      await portrait.decode();
      const brandImage = new Image();
      brandImage.src = document.querySelector(".brand-logo").src;
      await brandImage.decode();
      const fireMark = new Image();
      fireMark.src = "/assets/portfolio/image-e6b9ca703238.svg";
      await fireMark.decode();
      if (disposed) return;
      function artwork(back = false) {
        const c = document.createElement("canvas");
        c.width = 744;
        c.height = 1056;
        const ctx = c.getContext("2d");
        const g = ctx.createLinearGradient(0, 0, 744, 1056);
        g.addColorStop(0, back ? "#292a30" : "#ffa72b");
        g.addColorStop(0.45, back ? "#191a20" : "#ff9200");
        g.addColorStop(1, back ? "#111217" : "#ed8300");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 744, 1056);
        for (let i = 0; i < 6500; i++) {
          ctx.fillStyle = i % 2 ? "#ffffff04" : "#00000012";
          ctx.fillRect((i * 137.31) % 744, (i * 73.73) % 1056, 1, 1);
        }
        const text = (s, x, y, font, color = back ? "#ccccd1" : "#21170d") => {
          ctx.font = font;
          ctx.fillStyle = color;
          ctx.fillText(s, x, y);
        };
        ctx.fillStyle = "#1c1d23";
        ctx.fillRect(0, 0, 744, 181);
        ctx.save();
        ctx.globalAlpha = 0.8;
        if (back) ctx.drawImage(brandImage, 35, 7, 470, 189);
        else ctx.drawImage(fireMark, 326, 45, 92, 116);
        ctx.restore();
        ctx.fillStyle = "#090a0d";
        ctx.beginPath();
        ctx.roundRect(302, 15, 140, 18, 9);
        ctx.fill();
        if (!back) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(48, 205, 648, 510, 13);
          ctx.clip();
          ctx.drawImage(portrait, 48, 205, 648, 510);
          ctx.restore();
          text("ART JAZMINES", 54, 805, "75px Koulen,Impact,sans-serif");
          text(
            "Creative Developer",
            57,
            854,
            "29px Lato,Arial,sans-serif",
            "#3e2d17",
          );
          text(
            "DESIGN × DEVELOPMENT",
            57,
            902,
            "19px Lekton,monospace",
            "#493217",
          );
          ctx.fillStyle = "#352515";
          let x = 57;
          for (let i = 0; i < 81; i++) {
            const w = 1 + ((i * 7) % 4);
            if (i % 3) ctx.fillRect(x, 914, w, 57);
            x += w + 3;
          }
          text(
            "AJ / CREATIVE ACCESS",
            57,
            1008,
            "17px Lekton,monospace",
            "#493217",
          );
        } else {
          text("LET’S CONNECT.", 54, 213, "61px Koulen,Impact,sans-serif");
          text(
            "I build clear, responsive digital experiences.",
            54,
            279,
            "24px Lato,Arial,sans-serif",
          );
          text(
            "Where visual design meets frontend engineering.",
            54,
            320,
            "24px Lato,Arial,sans-serif",
            "#aeb3bd",
          );
          contacts.forEach(([label, detail], i) => {
            const y = 475 + i * contactRowGap;
            ctx.fillStyle = "#ffffff08";
            ctx.beginPath();
            ctx.roundRect(44, y, 656, contactRowHeight, 12);
            ctx.fill();
            text(label, 66, y + 38, "29px Lato,Arial,sans-serif");
            text(detail, 66, y + 75, "21px Lato,Arial,sans-serif", "#aeb3bd");
          });
          text(
            "GOOD IDEAS START WITH A HELLO.",
            54,
            1010,
            "19px Lekton,monospace",
            "#aeb3bd",
          );
        }
        const texture = new THREE.CanvasTexture(c);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(
          8,
          renderer.capabilities.getMaxAnisotropy(),
        );
        return texture;
      }
      const faceGeometry = new THREE.ShapeGeometry(
          roundedShape(width - 0.045, height - 0.045, 0.15),
          24,
        ),
        uv = faceGeometry.attributes.uv,
        pos = faceGeometry.attributes.position;
      for (let i = 0; i < uv.count; i++)
        uv.setXY(
          i,
          (pos.getX(i) + width / 2) / width,
          (pos.getY(i) + height / 2) / height,
        );
      const faces = [];
      for (const [group, back] of [
        [frontGroup, false],
        [backGroup, true],
      ]) {
        const face = new THREE.Mesh(
          faceGeometry,
          new THREE.MeshPhysicalMaterial({
            map: artwork(back),
            roughness: 0.48,
            metalness: 0.04,
            clearcoat: 0.35,
            clearcoatRoughness: 0.38,
          }),
        );
        group.add(face);
        faces.push(face);
      }
      const foil = new THREE.Mesh(
        new THREE.CircleGeometry(0.2, 64),
        new THREE.MeshPhysicalMaterial({
          color: 0xbcccb8,
          metalness: 1,
          roughness: 0.19,
          iridescence: 1,
          iridescenceIOR: 1.4,
          iridescenceThicknessRange: [100, 450],
          clearcoat: 0.35,
        }),
      );
      foil.position.set(0.91, -0.97, 0.004);
      frontGroup.add(foil);
      const metal = new THREE.MeshStandardMaterial({
        color: 0xb8bbc3,
        metalness: 1,
        roughness: 0.18,
      });
      function metalBox(w, h, d, x, y, z = 0) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), metal);
        m.position.set(x, y, z);
        card.add(m);
      }
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.135, 0.034, 12, 40),
        metal,
      );
      ring.position.set(0, height / 2 + 0.12, 0);
      card.add(ring);
      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 0.22, 24),
        metal,
      );
      barrel.position.set(0, height / 2 + 0.31, 0);
      card.add(barrel);
      metalBox(0.24, 0.13, 0.09, 0, attachY);
      metalBox(0.27, 0.045, 0.11, 0, height / 2 - 0.105, 0.071);
      metalBox(0.04, 0.17, 0.07, 0.102, height / 2 + 0.12, 0.025);
      // Continuous woven ribbon follows all physical chain nodes, with gradual twist.
      const ribbonSteps = 72,
        ribbonGeometry = new THREE.BufferGeometry(),
        ribbonPositions = new Float32Array((ribbonSteps + 1) * 6),
        ribbonUV = new Float32Array((ribbonSteps + 1) * 4),
        indices = [];
      for (let i = 0; i <= ribbonSteps; i++) {
        ribbonUV.set(
          [0, (i / ribbonSteps) * 6, 1, (i / ribbonSteps) * 6],
          i * 4,
        );
        if (i < ribbonSteps) {
          const a = i * 2;
          indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      ribbonGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(ribbonPositions, 3),
      );
      ribbonGeometry.setAttribute("uv", new THREE.BufferAttribute(ribbonUV, 2));
      ribbonGeometry.setIndex(indices);
      const weave = document.createElement("canvas");
      weave.width = 128;
      weave.height = 512;
      const wc = weave.getContext("2d");
      wc.fillStyle = "#34373b";
      wc.fillRect(0, 0, 128, 512);
      for (let x = 0; x < 128; x += 3) {
        wc.fillStyle = x % 2 ? "#ffffff0a" : "#00000030";
        wc.fillRect(x, 0, 1, 512);
      }
      for (let y = 0; y < 512; y += 4) {
        wc.fillStyle = "#ffffff08";
        wc.fillRect(0, y, 128, 1);
      }
      wc.save();
      wc.translate(80, 480);
      wc.rotate(-Math.PI / 2);
      wc.font = "21px Lekton,monospace";
      wc.fillStyle = "#ff9200";
      wc.fillText("ART JAZMINES / CREATIVE STUDIO", 0, 0);
      wc.restore();
      const fabric = new THREE.CanvasTexture(weave);
      fabric.wrapS = fabric.wrapT = THREE.RepeatWrapping;
      fabric.colorSpace = THREE.SRGBColorSpace;
      fabric.anisotropy = 4;
      const ribbon = new THREE.Mesh(
        ribbonGeometry,
        new THREE.MeshStandardMaterial({
          map: fabric,
          side: THREE.DoubleSide,
          roughness: 0.94,
          metalness: 0,
        }),
      );
      ribbon.frustumCulled = false;
      scene.add(ribbon);
      const raycaster = new THREE.Raycaster(),
        pointer = new THREE.Vector2(),
        plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0),
        intersection = new THREE.Vector3();
      const fineHover = matchMedia("(hover: hover) and (pointer: fine)");
      canvas.dataset.interaction = "idle";
      function hit(e) {
        const bounds = canvas.getBoundingClientRect();
        if (
          !stageVisible ||
          document.body.dataset.menuOpen === "true" ||
          e.clientY < header.getBoundingClientRect().bottom ||
          e.clientX < bounds.left ||
          e.clientX > bounds.right ||
          e.clientY < bounds.top ||
          e.clientY > bounds.bottom
        )
          return;
        pointer.set(
          ((e.clientX - canvas.getBoundingClientRect().left) /
            canvas.clientWidth) *
            2 -
            1,
          1 -
            ((e.clientY - canvas.getBoundingClientRect().top) /
              canvas.clientHeight) *
              2,
        );
        raycaster.setFromCamera(pointer, camera);
        return raycaster.intersectObjects(faces, false)[0];
      }
      function dragTarget(e) {
        pointer.set(
          ((e.clientX - canvas.getBoundingClientRect().left) /
            canvas.clientWidth) *
            2 -
            1,
          1 -
            ((e.clientY - canvas.getBoundingClientRect().top) /
              canvas.clientHeight) *
              2,
        );
        raycaster.setFromCamera(pointer, camera);
        if (raycaster.ray.intersectPlane(plane, intersection)) {
          const anchor = new THREE.Vector3(0, anchorY, 0),
            delta = intersection.clone().sub(anchor),
            reach = length + height + 0.5;
          if (delta.length() > reach)
            intersection.copy(anchor).add(delta.setLength(reach));
          grabBody.position.set(intersection.x, intersection.y, intersection.z);
          grabBody.velocity.setZero();
        }
      }
      function endDrag(e, cancelled = false) {
        if (!drag || (e && e.pointerId !== drag.id)) return;
        const was = drag;
        world.removeConstraint(was.constraint);
        drag = null;
        canvas.dataset.interaction = "idle";
        delete document.body.dataset.badgeCursor;
        if (canvas.hasPointerCapture(was.id))
          canvas.releasePointerCapture(was.id);
        if (cancelled || was.moved) return;
        if (was.link === "/contact") {
          onContact();
        } else if (was.link) {
          window.open(was.link, "_blank", "noopener,noreferrer");
        } else flip();
      }
      function releaseHover() {
        if (!hoverGrab) return;
        world.removeConstraint(hoverGrab.constraint);
        hoverGrab = null;
        hoverArmed = false;
        canvas.dataset.interaction = drag ? "drag" : "idle";
        delete document.body.dataset.badgeCursor;
      }
      function startHover(e, h) {
        plane.constant = -h.point.z;
        const local = badge.pointToLocalFrame(
          new CANNON.Vec3(h.point.x, h.point.y, h.point.z),
        );
        grabBody.position.set(h.point.x, h.point.y, h.point.z);
        const constraint = new CANNON.PointToPointConstraint(
          badge,
          local,
          grabBody,
          new CANNON.Vec3(),
          45,
        );
        world.addConstraint(constraint);
        hoverGrab = { constraint, x: e.clientX, y: e.clientY, travelled: 0 };
        canvas.dataset.interaction = "hover";
        document.body.dataset.badgeCursor = "grabbing";
      }
      // Delegate picking through the transparent overlay; empty space stays clickable.
      listen(
        document,
        "pointerdown",
        (e) => {
          if (drag || (e.pointerType === "mouse" && e.button !== 0)) return;
          releaseHover();
          const h = hit(e);
          if (!h) return;
          e.preventDefault();
          e.stopPropagation();
          canvas.focus({ preventScroll: true });
          canvas.setPointerCapture(e.pointerId);
          plane.constant = -h.point.z;
          const local = badge.pointToLocalFrame(
            new CANNON.Vec3(h.point.x, h.point.y, h.point.z),
          );
          grabBody.position.set(h.point.x, h.point.y, h.point.z);
          const constraint = new CANNON.PointToPointConstraint(
            badge,
            local,
            grabBody,
            new CANNON.Vec3(),
            180,
          );
          world.addConstraint(constraint);
          let link = null;
          if (h.object === faces[1]) {
            const py = (1 - h.uv.y) * 1056,
              px = h.uv.x * 744,
              row = Math.floor((py - 475) / contactRowGap);
            if (
              px >= 44 &&
              px <= 700 &&
              row >= 0 &&
              row < contacts.length &&
              py <= 475 + row * contactRowGap + contactRowHeight
            )
              link = contacts[row][2];
          }
          drag = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            moved: false,
            constraint,
            link,
          };
          canvas.dataset.interaction = "drag";
          document.body.dataset.badgeCursor = "grabbing";
        },
        true,
      );
      listen(document, "pointermove", (e) => {
        if (drag) {
          if (e.pointerId !== drag.id) return;
          if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6)
            drag.moved = true;
          dragTarget(e);
          return;
        }
        if (
          e.pointerType !== "mouse" ||
          e.buttons !== 0 ||
          !fineHover.matches ||
          reducedMotion.matches ||
          document.body.dataset.menuOpen === "true"
        ) {
          releaseHover();
          return;
        }
        if (hoverGrab) {
          const bounds = canvas.getBoundingClientRect();
          if (
            e.clientY < header.getBoundingClientRect().bottom ||
            e.clientX < bounds.left ||
            e.clientX > bounds.right ||
            e.clientY < bounds.top ||
            e.clientY > bounds.bottom
          ) {
            releaseHover();
            return;
          }
          hoverGrab.travelled += Math.hypot(
            e.clientX - hoverGrab.x,
            e.clientY - hoverGrab.y,
          );
          hoverGrab.x = e.clientX;
          hoverGrab.y = e.clientY;
          if (hoverGrab.travelled >= 80) releaseHover();
          else dragTarget(e);
          return;
        }
        const h = hit(e);
        if (!h) hoverArmed = true;
        if (h && hoverArmed) startHover(e, h);
        else document.body.dataset.badgeCursor = h ? "grab" : "";
      });
      listen(document, "pointerup", (e) => endDrag(e));
      listen(document, "pointercancel", (e) => {
        releaseHover();
        endDrag(e, true);
      });
      listen(document, "visibilitychange", () => {
        if (document.hidden) releaseHover();
      });
      listen(document, "lostpointercapture", (e) => endDrag(e, true));
      listen(
        document,
        "click",
        (e) => {
          if (hit(e)) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true,
      );
      listen(window, "blur", () => {
        releaseHover();
        endDrag(null, true);
      });
      listen(window, "scroll", releaseHover, { passive: true });
      listen(document, "pointerout", (e) => {
        if (!e.relatedTarget) releaseHover();
      });
      function flip() {
        releaseHover();
        targetYaw += Math.PI;
        canvas.setAttribute(
          "aria-pressed",
          String(Math.round(targetYaw / Math.PI) % 2 === 1),
        );
      }

      function reset() {
        releaseHover();
        endDrag(null, true);
        targetYaw = 0;
        canvas.setAttribute("aria-pressed", "false");
        for (let i = 0; i <= segmentCount; i++) {
          const b = rope[i];
          b.position.set(0, anchorY - i * segmentLength, 0);
          b.velocity.setZero();
          b.angularVelocity.setZero();
          b.quaternion.set(0, 0, 0, 1);
        }
        badge.position.set(0, anchorY - length - attachY, 0);
        badge.velocity.setZero();
        badge.angularVelocity.setZero();
        badge.quaternion.set(0, 0, 0, 1);
      }

      function resize() {
        releaseHover();
        endDrag(null, true);
        const stage = badgeStage.getBoundingClientRect();
        const heroBounds = hero.getBoundingClientRect();
        // Full viewport width plus room below the hero for a wide/downward swing.
        canvas.style.setProperty(
          "--badge-canvas-left",
          `${-heroBounds.left}px`,
        );
        canvas.style.setProperty(
          "--badge-canvas-width",
          `${document.documentElement.clientWidth}px`,
        );
        canvas.style.setProperty(
          "--badge-canvas-height",
          `${heroBounds.height + stage.height / 4}px`,
        );
        const rect = canvas.getBoundingClientRect();
        camera.aspect = stage.width / stage.height;
        const worldHeight = Math.max(6.2, 3.15 / camera.aspect);
        camera.position.z =
          worldHeight /
          (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
        camera.position.y = 0;
        // Expand the camera window without changing the badge's scale or anchor.
        camera.setViewOffset(
          stage.width,
          stage.height,
          -(stage.left - rect.left),
          -(stage.top - rect.top),
          rect.width,
          rect.height,
        );
        const nextAnchor = worldHeight / 2 + 0.05,
          shift = nextAnchor - anchorY;
        anchorY = nextAnchor;
        for (const body of [...rope, badge]) body.position.y += shift;
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        renderer.setSize(rect.width, rect.height, false);
      }
      const resizeObserver = new ResizeObserver(resize);
      cleaners.push(() => resizeObserver.disconnect());
      cleaners.push(() => endDrag(null, true));
      cleaners.push(releaseHover);
      resizeObserver.observe(badgeStage);
      resizeObserver.observe(hero);
      listen(window, "resize", resize);
      resize();
      listen(canvas, "focus", () => {
        if (canvas.matches(":focus-visible"))
          badgeStage.scrollIntoView({ block: "center", behavior: "instant" });
      });
      listen(canvas, "keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          flip();
        }
        if (event.key === "Escape") {
          event.preventDefault();
          reset();
        }
      });
      // A touch on the card grabs it; a touch in empty space scrolls the page.
      listen(
        document,
        "touchstart",
        (event) => {
          if ([...event.changedTouches].some((touch) => hit(touch)))
            event.preventDefault();
        },
        { passive: false },
      );
      const visibilityObserver = new IntersectionObserver(
        (entries) => {
          stageVisible = entries[0].isIntersecting;
          if (!stageVisible) {
            releaseHover();
            endDrag(null, true);
          }
        },
        { rootMargin: "100px" },
      );
      visibilityObserver.observe(canvas);
      cleaners.push(() => visibilityObserver.disconnect());
      const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
      if (!reducedMotion.matches) {
        badge.velocity.x = 1.5;
        badge.angularVelocity.set(0.1, 0.3, -0.25);
      }
      const desired = new CANNON.Quaternion(),
        difference = new CANNON.Quaternion(),
        inverse = new CANNON.Quaternion(),
        ribbonRotation = new THREE.Quaternion(),
        ribbonRest = new THREE.Quaternion(),
        side = new THREE.Vector3(),
        tangent = new THREE.Vector3(),
        p = new THREE.Vector3(),
        curve = new THREE.CatmullRomCurve3(
          rope.map((b) => new THREE.Vector3().copy(b.position)),
        );
      function physicsStep() {
        // Damped swivel torque preserves natural off-center drag response.
        if (!drag && !hoverGrab) {
          desired.setFromEuler(0, targetYaw, 0);
          badge.quaternion.inverse(inverse);
          desired.mult(inverse, difference);
          const sign = difference.w < 0 ? -1 : 1;
          badge.torque.x +=
            difference.x * sign * 7 - badge.angularVelocity.x * 1.8;
          badge.torque.y +=
            difference.y * sign * 5 - badge.angularVelocity.y * 1.3;
          badge.torque.z +=
            difference.z * sign * 4 - badge.angularVelocity.z * 1.2;
        }
        world.step(1 / 120);
      }
      let accumulator = 0;
      function frame(time) {
        if (disposed) return;
        if (
          hoverGrab &&
          (document.hidden ||
            document.body.dataset.menuOpen === "true" ||
            !fineHover.matches ||
            reducedMotion.matches)
        )
          releaseHover();
        if (document.hidden || !stageVisible) {
          previousTime = time;
          raf = requestAnimationFrame(frame);
          return;
        }
        accumulator += Math.min((time - (previousTime || time)) / 1000, 0.05);
        previousTime = time;
        while (accumulator >= 1 / 120) {
          physicsStep();
          accumulator -= 1 / 120;
        }
        card.position.copy(badge.position);
        card.quaternion.copy(badge.quaternion);
        curve.points.forEach((v, i) => v.copy(rope[i].position));
        for (let i = 0; i <= ribbonSteps; i++) {
          const t = i / ribbonSteps;
          p.copy(curve.getPoint(t));
          tangent.copy(curve.getTangent(t));
          // Quaternion interpolation keeps a half-twist continuous at 180°.
          ribbonRotation.slerpQuaternions(ribbonRest, card.quaternion, t * t);
          side.set(1, 0, 0).applyQuaternion(ribbonRotation);
          side.addScaledVector(tangent, -side.dot(tangent));
          if (side.lengthSq() < 0.001) side.set(0, 0, 1).cross(tangent);
          side.normalize().multiplyScalar(0.105);
          ribbonPositions.set(
            [
              p.x - side.x,
              p.y - side.y,
              p.z - side.z,
              p.x + side.x,
              p.y + side.y,
              p.z + side.z,
            ],
            i * 6,
          );
        }
        ribbonGeometry.attributes.position.needsUpdate = true;
        ribbonGeometry.computeVertexNormals();
        renderer.render(scene, camera);
        raf = requestAnimationFrame(frame);
      }
      listen(canvas, "webglcontextlost", (e) => {
        e.preventDefault();
        status.hidden = false;
        status.textContent =
          "The 3D view was interrupted. Reload to restore the pass. The rest of the portfolio is available below.";
      });

      status.hidden = true;
      raf = requestAnimationFrame(frame);
    } catch (error) {
      if (disposed) return;
      dispose();
      console.error("Badge initialization failed:", error);
      status.hidden = false;
      status.textContent =
        "The interactive pass needs WebGL. Explore the portfolio below or get in touch.";
    }
  }
  void initialize();
  return dispose;
}
