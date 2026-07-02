(() => {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d", { alpha: false });

  const W = canvas.width;
  const H = canvas.height;
  const TAU = Math.PI * 2;
  const ARENA = { x: W / 2, y: 372, r: 315 };
  const ASSET_SCALE = 1254 / 1254;

  const sprites = new Image();
  sprites.src = "assets/sprite-atlas.png";
  const arenaImage = new Image();
  arenaImage.src = "assets/arena.png";

  const sprite = {
    player: { x: 36, y: 250, w: 164, h: 160, anchorX: 0.5, anchorY: 0.55 },
    roll: { x: 244, y: 222, w: 236, h: 176, anchorX: 0.5, anchorY: 0.52 },
    boss: { x: 505, y: 58, w: 350, h: 482, anchorX: 0.5, anchorY: 0.54 },
    bossRage: { x: 897, y: 42, w: 350, h: 506, anchorX: 0.5, anchorY: 0.54 },
    playerShot: { x: 72, y: 676, w: 126, h: 76, anchorX: 0.52, anchorY: 0.5 },
    bossShot: { x: 286, y: 662, w: 78, h: 86, anchorX: 0.5, anchorY: 0.5 },
    heavyShot: { x: 470, y: 622, w: 186, h: 188, anchorX: 0.5, anchorY: 0.5 },
    explosion: { x: 710, y: 632, w: 190, h: 176, anchorX: 0.5, anchorY: 0.5 },
    afterimage: { x: 982, y: 610, w: 202, h: 210, anchorX: 0.5, anchorY: 0.5 },
    hazard: { x: 76, y: 858, w: 332, h: 302, anchorX: 0.5, anchorY: 0.5 },
    heart: { x: 552, y: 936, w: 216, h: 192, anchorX: 0.5, anchorY: 0.5 },
    reticle: { x: 856, y: 914, w: 188, h: 188, anchorX: 0.5, anchorY: 0.5 },
  };

  const keys = new Set();
  const mouse = { x: W / 2, y: H / 2, down: false };

  let state = makeInitialState("menu");
  let lastTime = performance.now();
  let manualStepping = false;

  function makeInitialState(mode = "playing") {
    return {
      mode,
      time: 0,
      messageTimer: 0,
      screenShake: 0,
      hitStop: 0,
      bossPatternIndex: 0,
      bossPatternTimer: 0,
      bossAttackTimer: 0,
      spiralAngle: -Math.PI / 2,
      pickupsQueued: { first: false, second: false },
      player: {
        x: W / 2,
        y: 595,
        vx: 0,
        vy: 0,
        r: 18,
        hp: 6,
        maxHp: 6,
        aim: -Math.PI / 2,
        fireCooldown: 0,
        rollTimer: 0,
        rollDuration: 0.38,
        rollCooldown: 0,
        invincibleTimer: 0,
        hurtCooldown: 0,
        rollDirX: 0,
        rollDirY: -1,
        shootHeld: false,
      },
      boss: {
        x: W / 2,
        y: 162,
        baseX: W / 2,
        baseY: 162,
        r: 84,
        hp: 520,
        maxHp: 520,
        alive: true,
      },
      playerBullets: [],
      bossBullets: [],
      hazards: [],
      effects: [],
      pickups: [],
      particles: [],
    };
  }

  function startGame() {
    state = makeInitialState("playing");
    canvas.focus({ preventScroll: true });
  }

  function setMouseFromEvent(event) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = clamp(((event.clientX - rect.left) / rect.width) * W, 0, W);
    mouse.y = clamp(((event.clientY - rect.top) / rect.height) * H, 0, H);
  }

  canvas.addEventListener("mousemove", setMouseFromEvent);
  canvas.addEventListener("mousedown", (event) => {
    setMouseFromEvent(event);
    canvas.focus({ preventScroll: true });
    if (event.button !== 0) return;
    if (state.mode === "menu" || state.mode === "won" || state.mode === "lost") {
      startGame();
      return;
    }
    mouse.down = true;
    state.player.shootHeld = true;
  });
  window.addEventListener("mouseup", (event) => {
    if (event.button !== 0) return;
    mouse.down = false;
    if (state && state.player) state.player.shootHeld = false;
  });
  canvas.addEventListener("contextmenu", (event) => event.preventDefault());

  window.addEventListener("keydown", (event) => {
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.code)) {
      event.preventDefault();
    }
    if (event.code === "Enter" && (state.mode === "menu" || state.mode === "won" || state.mode === "lost")) {
      startGame();
      return;
    }
    if (event.code === "KeyR" && (state.mode === "won" || state.mode === "lost" || state.mode === "playing")) {
      startGame();
      return;
    }
    if (event.code === "KeyP" && (state.mode === "playing" || state.mode === "paused")) {
      state.mode = state.mode === "playing" ? "paused" : "playing";
      return;
    }
    if (event.code === "KeyF") {
      toggleFullscreen();
      return;
    }
    keys.add(event.code);
    if (event.code === "Space" && state.mode === "playing") {
      tryStartRoll();
    }
  });

  window.addEventListener("keyup", (event) => {
    keys.delete(event.code);
  });

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      canvas.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }

  function update(dt) {
    dt = Math.min(dt, 1 / 20);
    state.time += dt;
    if (state.hitStop > 0) {
      state.hitStop -= dt;
      return;
    }
    if (state.screenShake > 0) state.screenShake = Math.max(0, state.screenShake - dt * 24);
    if (state.messageTimer > 0) state.messageTimer -= dt;

    if (state.mode !== "playing") {
      updateEffects(dt);
      return;
    }

    updatePlayer(dt);
    updateBoss(dt);
    updatePlayerBullets(dt);
    updateBossBullets(dt);
    updateHazards(dt);
    updatePickups(dt);
    updateEffects(dt);
    updateParticles(dt);
    checkBossMilestones();

    if (state.player.hp <= 0) {
      state.mode = "lost";
      burst(state.player.x, state.player.y, 18, "#63d9ff");
    }
    if (state.boss.hp <= 0 && state.boss.alive) {
      state.boss.alive = false;
      state.mode = "won";
      state.screenShake = 14;
      for (let i = 0; i < 10; i++) {
        spawnEffect("explosion", state.boss.x + rand(-80, 80), state.boss.y + rand(-55, 75), rand(0.55, 1.1), rand(0, TAU));
      }
      burst(state.boss.x, state.boss.y, 48, "#ff9d36");
    }
  }

  function updatePlayer(dt) {
    const p = state.player;
    const aimDx = mouse.x - p.x;
    const aimDy = mouse.y - p.y;
    if (Math.hypot(aimDx, aimDy) > 1) p.aim = Math.atan2(aimDy, aimDx);

    p.fireCooldown = Math.max(0, p.fireCooldown - dt);
    p.rollCooldown = Math.max(0, p.rollCooldown - dt);
    p.invincibleTimer = Math.max(0, p.invincibleTimer - dt);
    p.hurtCooldown = Math.max(0, p.hurtCooldown - dt);

    const input = movementInput();
    if (p.rollTimer > 0) {
      p.rollTimer = Math.max(0, p.rollTimer - dt);
      p.x += p.rollDirX * 505 * dt;
      p.y += p.rollDirY * 505 * dt;
      p.invincibleTimer = Math.max(p.invincibleTimer, p.rollTimer + 0.06);
      if (Math.floor(state.time * 42) % 3 === 0) {
        state.effects.push({ kind: "afterimage", x: p.x, y: p.y, age: 0, life: 0.22, scale: 0.32, rot: Math.atan2(p.rollDirY, p.rollDirX) });
      }
    } else {
      const speed = input.moving ? 235 : 0;
      p.vx = input.x * speed;
      p.vy = input.y * speed;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    clampToArena(p, p.r);

    if ((mouse.down || p.shootHeld) && p.fireCooldown <= 0) {
      shootPlayerBullet();
      p.fireCooldown = 0.118;
    }
  }

  function movementInput() {
    let x = 0;
    let y = 0;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) x -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) x += 1;
    if (keys.has("KeyW") || keys.has("ArrowUp")) y -= 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) y += 1;
    const len = Math.hypot(x, y);
    if (len > 0) return { x: x / len, y: y / len, moving: true };
    return { x: 0, y: 0, moving: false };
  }

  function tryStartRoll() {
    const p = state.player;
    if (p.rollCooldown > 0 || p.rollTimer > 0) return;
    const input = movementInput();
    if (input.moving) {
      p.rollDirX = input.x;
      p.rollDirY = input.y;
    } else {
      p.rollDirX = Math.cos(p.aim);
      p.rollDirY = Math.sin(p.aim);
    }
    p.rollTimer = p.rollDuration;
    p.rollCooldown = 0.82;
    p.invincibleTimer = p.rollDuration + 0.1;
    spawnEffect("afterimage", p.x, p.y, 0.38, Math.atan2(p.rollDirY, p.rollDirX));
  }

  function shootPlayerBullet() {
    const p = state.player;
    const speed = 610;
    const dx = Math.cos(p.aim);
    const dy = Math.sin(p.aim);
    state.playerBullets.push({
      x: p.x + dx * 25,
      y: p.y + dy * 25,
      vx: dx * speed,
      vy: dy * speed,
      r: 7,
      damage: 7,
      age: 0,
      rot: p.aim,
    });
  }

  function updateBoss(dt) {
    const boss = state.boss;
    const enraged = boss.hp < boss.maxHp * 0.5;
    const t = state.time;
    boss.x = boss.baseX + Math.sin(t * (enraged ? 1.25 : 0.82)) * (enraged ? 86 : 58);
    boss.y = boss.baseY + Math.sin(t * 0.56) * 15;

    state.bossPatternTimer += dt;
    state.bossAttackTimer += dt;
    const patternLength = enraged ? 4.4 : 5.4;
    if (state.bossPatternTimer > patternLength) {
      state.bossPatternTimer = 0;
      state.bossAttackTimer = 2;
      state.bossPatternIndex = (state.bossPatternIndex + 1) % 4;
    }

    if (state.bossPatternIndex === 0) radialPattern(dt, enraged);
    if (state.bossPatternIndex === 1) aimedPattern(dt, enraged);
    if (state.bossPatternIndex === 2) spiralPattern(dt, enraged);
    if (state.bossPatternIndex === 3) hazardPattern(dt, enraged);
  }

  function radialPattern(dt, enraged) {
    const every = enraged ? 0.82 : 1.05;
    if (!timerReady(every)) return;
    const count = enraged ? 30 : 22;
    const offset = state.time * (enraged ? 1.15 : 0.72);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * TAU + offset;
      spawnBossBullet(angle, enraged ? 172 : 145, "normal");
    }
  }

  function aimedPattern(dt, enraged) {
    const every = enraged ? 0.42 : 0.58;
    if (!timerReady(every)) return;
    const boss = state.boss;
    const p = state.player;
    const base = Math.atan2(p.y - boss.y, p.x - boss.x);
    const shots = enraged ? [-0.34, -0.17, 0, 0.17, 0.34] : [-0.22, 0, 0.22];
    for (const spread of shots) spawnBossBullet(base + spread, enraged ? 250 : 220, "normal");
    if (enraged && Math.random() < 0.36) spawnBossBullet(base, 155, "heavy");
  }

  function spiralPattern(dt, enraged) {
    const every = enraged ? 0.055 : 0.075;
    if (!timerReady(every)) return;
    const step = enraged ? 0.24 : 0.19;
    state.spiralAngle += step;
    spawnBossBullet(state.spiralAngle, enraged ? 205 : 178, "normal");
    spawnBossBullet(state.spiralAngle + Math.PI, enraged ? 205 : 178, "normal");
    if (enraged) {
      spawnBossBullet(state.spiralAngle + Math.PI / 2, 170, "normal");
      spawnBossBullet(state.spiralAngle - Math.PI / 2, 170, "normal");
    }
  }

  function hazardPattern(dt, enraged) {
    const every = enraged ? 0.62 : 0.85;
    if (!timerReady(every)) return;
    const p = state.player;
    const count = enraged ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const angle = i === 0 ? 0 : rand(0, TAU);
      const dist = i === 0 ? 0 : rand(70, 130);
      const x = clamp(p.x + Math.cos(angle) * dist + rand(-36, 36), ARENA.x - ARENA.r + 45, ARENA.x + ARENA.r - 45);
      const y = clamp(p.y + Math.sin(angle) * dist + rand(-36, 36), ARENA.y - ARENA.r + 45, ARENA.y + ARENA.r - 45);
      state.hazards.push({ x, y, r: enraged ? 66 : 58, timer: 1.0, pulse: 0 });
    }
  }

  function timerReady(every) {
    if (state.bossAttackTimer < every) return false;
    state.bossAttackTimer = 0;
    return true;
  }

  function spawnBossBullet(angle, speed, type) {
    const boss = state.boss;
    const r = type === "heavy" ? 20 : 11;
    state.bossBullets.push({
      x: boss.x + Math.cos(angle) * 72,
      y: boss.y + Math.sin(angle) * 54,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r,
      age: 0,
      type,
      rot: angle,
      damage: type === "heavy" ? 2 : 1,
    });
  }

  function updatePlayerBullets(dt) {
    const boss = state.boss;
    for (let i = state.playerBullets.length - 1; i >= 0; i--) {
      const b = state.playerBullets[i];
      b.age += dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.x < -60 || b.x > W + 60 || b.y < -60 || b.y > H + 60 || b.age > 1.45) {
        state.playerBullets.splice(i, 1);
        continue;
      }
      if (boss.alive && dist(b.x, b.y, boss.x, boss.y) < b.r + boss.r * 0.78) {
        boss.hp = Math.max(0, boss.hp - b.damage);
        state.playerBullets.splice(i, 1);
        spawnEffect("explosion", b.x, b.y, 0.22, b.rot);
        burst(b.x, b.y, 4, "#66eaff");
        state.hitStop = 0.012;
      }
    }
  }

  function updateBossBullets(dt) {
    const p = state.player;
    for (let i = state.bossBullets.length - 1; i >= 0; i--) {
      const b = state.bossBullets[i];
      b.age += dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.x < -90 || b.x > W + 90 || b.y < -90 || b.y > H + 90 || b.age > 7) {
        state.bossBullets.splice(i, 1);
        continue;
      }
      if (!isPlayerInvincible() && dist(b.x, b.y, p.x, p.y) < b.r + p.r * 0.82) {
        damagePlayer(b.damage);
        state.bossBullets.splice(i, 1);
        spawnEffect("explosion", p.x, p.y, 0.28, 0);
      }
    }
  }

  function updateHazards(dt) {
    const p = state.player;
    for (let i = state.hazards.length - 1; i >= 0; i--) {
      const h = state.hazards[i];
      h.timer -= dt;
      h.pulse += dt;
      if (h.timer <= 0) {
        spawnEffect("explosion", h.x, h.y, h.r / 92, 0);
        burst(h.x, h.y, 10, "#ff6136");
        const angleToPlayer = Math.atan2(p.y - h.y, p.x - h.x);
        for (let j = 0; j < 10; j++) {
          spawnBossBullet(angleToPlayer + (j - 4.5) * 0.15, 160 + j * 4, "normal");
        }
        if (!isPlayerInvincible() && dist(h.x, h.y, p.x, p.y) < h.r + p.r * 0.55) damagePlayer(2);
        state.hazards.splice(i, 1);
      }
    }
  }

  function updatePickups(dt) {
    const p = state.player;
    for (let i = state.pickups.length - 1; i >= 0; i--) {
      const item = state.pickups[i];
      item.age += dt;
      item.y += Math.sin((state.time + item.seed) * 4) * 7 * dt;
      if (dist(item.x, item.y, p.x, p.y) < 34) {
        p.hp = Math.min(p.maxHp, p.hp + 2);
        state.pickups.splice(i, 1);
        burst(p.x, p.y, 16, "#8dff9e");
      }
    }
  }

  function updateEffects(dt) {
    for (let i = state.effects.length - 1; i >= 0; i--) {
      const e = state.effects[i];
      e.age += dt;
      if (e.age >= e.life) state.effects.splice(i, 1);
    }
  }

  function updateParticles(dt) {
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.98;
      p.vy *= 0.98;
      if (p.age > p.life) state.particles.splice(i, 1);
    }
  }

  function checkBossMilestones() {
    const boss = state.boss;
    if (!state.pickupsQueued.first && boss.hp < boss.maxHp * 0.68) {
      state.pickupsQueued.first = true;
      spawnPickup(ARENA.x - 170, ARENA.y + 55);
    }
    if (!state.pickupsQueued.second && boss.hp < boss.maxHp * 0.36) {
      state.pickupsQueued.second = true;
      spawnPickup(ARENA.x + 180, ARENA.y + 40);
      state.screenShake = 8;
      state.bossBullets.length = Math.min(state.bossBullets.length, 22);
    }
  }

  function damagePlayer(amount) {
    const p = state.player;
    if (p.hurtCooldown > 0 || isPlayerInvincible()) return;
    p.hp = Math.max(0, p.hp - amount);
    p.hurtCooldown = 0.78;
    p.invincibleTimer = 0.58;
    state.screenShake = 8;
    burst(p.x, p.y, 12, "#f7d36b");
  }

  function isPlayerInvincible() {
    const p = state.player;
    return p.invincibleTimer > 0 || p.rollTimer > 0 || p.hurtCooldown > 0;
  }

  function spawnEffect(kind, x, y, scale, rot) {
    state.effects.push({ kind, x, y, scale, rot, age: 0, life: kind === "explosion" ? 0.32 : 0.24 });
  }

  function spawnPickup(x, y) {
    state.pickups.push({ x, y, age: 0, seed: Math.random() * 100 });
  }

  function burst(x, y, count, color) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, TAU);
      const s = rand(45, 250);
      state.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: rand(1.5, 4.5), age: 0, life: rand(0.22, 0.72), color });
    }
  }

  function render() {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, H);

    const shake = state.screenShake > 0 ? state.screenShake : 0;
    if (shake) ctx.translate(rand(-shake, shake), rand(-shake, shake));

    drawArena();
    drawWorld();
    ctx.restore();
    drawUi();
    drawReticle();
  }

  function drawArena() {
    if (arenaImage.complete && arenaImage.naturalWidth) {
      ctx.drawImage(arenaImage, 0, 0, W, H);
    } else {
      ctx.fillStyle = "#24212a";
      ctx.fillRect(0, 0, W, H);
    }
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = "#f6be61";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ARENA.x, ARENA.y, ARENA.r, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  function drawWorld() {
    for (const h of state.hazards) drawHazard(h);
    for (const p of state.pickups) drawSprite("heart", p.x, p.y, 0.25 + Math.sin((state.time + p.seed) * 5) * 0.012, 0, 1);
    for (const e of state.effects) drawEffect(e);
    drawBoss();
    for (const b of state.playerBullets) drawSprite("playerShot", b.x, b.y, 0.24, b.rot, 1);
    for (const b of state.bossBullets) {
      drawSprite(b.type === "heavy" ? "heavyShot" : "bossShot", b.x, b.y, b.type === "heavy" ? 0.24 : 0.19, b.rot + state.time * 3, 1);
    }
    drawPlayer();
    drawParticles();
    if (state.mode === "menu") drawMenu();
    if (state.mode === "paused") drawPanel("PAUSED", "Press P to resume", "F toggles fullscreen");
    if (state.mode === "won") drawPanel("FORGE CORE BROKEN", "Click or press Enter to fight again", "Final clear");
    if (state.mode === "lost") drawPanel("ARMOR CRACKED", "Click or press Enter to retry", "Dodge through bullets with Space");
  }

  function drawPlayer() {
    const p = state.player;
    const alpha = isPlayerInvincible() && Math.floor(state.time * 18) % 2 === 0 ? 0.66 : 1;
    if (p.rollTimer > 0) {
      drawSprite("roll", p.x, p.y, 0.38, Math.atan2(p.rollDirY, p.rollDirX), alpha);
    } else {
      drawSprite("player", p.x, p.y, 0.34, p.aim, alpha);
    }
  }

  function drawBoss() {
    const boss = state.boss;
    if (!boss.alive && state.mode !== "won") return;
    const enraged = boss.hp < boss.maxHp * 0.5;
    const scale = enraged ? 0.5 + Math.sin(state.time * 8) * 0.008 : 0.48;
    drawSprite(enraged ? "bossRage" : "boss", boss.x, boss.y, scale, Math.sin(state.time * 0.9) * 0.025, boss.alive ? 1 : 0.5);
  }

  function drawHazard(h) {
    const pct = clamp(h.timer, 0, 1);
    const alpha = 0.35 + (1 - pct) * 0.45;
    drawSprite("hazard", h.x, h.y, (h.r / 148) * (1.04 + Math.sin(h.pulse * 14) * 0.03), state.time * 0.8, alpha);
    ctx.save();
    ctx.globalAlpha = 0.18 + (1 - pct) * 0.25;
    ctx.fillStyle = "#ff543d";
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * (1 - pct * 0.18), 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawEffect(e) {
    const t = e.age / e.life;
    const alpha = 1 - t;
    if (e.kind === "explosion") {
      drawSprite("explosion", e.x, e.y, e.scale * (0.35 + t * 0.35), e.rot, alpha);
    } else {
      drawSprite("afterimage", e.x, e.y, e.scale * (1 + t * 0.25), e.rot, alpha * 0.82);
    }
  }

  function drawParticles() {
    ctx.save();
    for (const p of state.particles) {
      const a = 1 - p.age / p.life;
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.5 + a), 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSprite(name, x, y, scale = 1, rot = 0, alpha = 1) {
    const s = sprite[name];
    if (!s || !sprites.complete || !sprites.naturalWidth) {
      drawFallback(name, x, y, scale, alpha);
      return;
    }
    const dw = s.w * scale * ASSET_SCALE;
    const dh = s.h * scale * ASSET_SCALE;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.drawImage(sprites, s.x, s.y, s.w, s.h, -dw * s.anchorX, -dh * s.anchorY, dw, dh);
    ctx.restore();
  }

  function drawFallback(name, x, y, scale, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = name.includes("boss") ? "#d97530" : name.includes("Shot") ? "#ffb347" : "#63d9ff";
    ctx.beginPath();
    ctx.arc(x, y, 20 * scale, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawUi() {
    if (state.mode === "menu") return;
    const p = state.player;
    const boss = state.boss;
    ctx.save();
    ctx.imageSmoothingEnabled = true;

    drawBar(28, 24, 250, 18, p.hp / p.maxHp, "#5ee889", "#25313a", "ARMOR");
    drawBar(W / 2 - 230, H - 34, 460, 16, boss.hp / boss.maxHp, boss.hp < boss.maxHp * 0.5 ? "#ff6e3b" : "#f7bd47", "#2d1f1f", "FORGE CORE");

    const rollReady = p.rollCooldown <= 0;
    ctx.globalAlpha = rollReady ? 1 : 0.68;
    drawBar(28, 52, 180, 10, rollReady ? 1 : 1 - p.rollCooldown / 0.82, "#73dfff", "#24313d", "ROLL");
    ctx.globalAlpha = 1;

    ctx.font = "700 13px Inter, system-ui, sans-serif";
    ctx.fillStyle = "#f5d58c";
    ctx.textAlign = "right";
    ctx.fillText("R restart  P pause  F fullscreen", W - 26, 31);
    ctx.restore();
  }

  function drawBar(x, y, w, h, pct, fill, bg, label) {
    pct = clamp(pct, 0, 1);
    ctx.save();
    ctx.fillStyle = "rgba(8, 7, 10, 0.56)";
    roundRect(x - 5, y - 5, w + 10, h + 10, 6);
    ctx.fill();
    ctx.fillStyle = bg;
    roundRect(x, y, w, h, 4);
    ctx.fill();
    ctx.fillStyle = fill;
    roundRect(x, y, w * pct, h, 4);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 235, 182, 0.45)";
    ctx.lineWidth = 1;
    roundRect(x, y, w, h, 4);
    ctx.stroke();
    ctx.font = "800 11px Inter, system-ui, sans-serif";
    ctx.fillStyle = "#fff0c0";
    ctx.textAlign = "left";
    ctx.fillText(label, x + 6, y + h - 4);
    ctx.restore();
  }

  function drawReticle() {
    if (state.mode === "menu") return;
    drawSprite("reticle", mouse.x, mouse.y, 0.2 + Math.sin(state.time * 10) * 0.01, state.time * 0.4, 0.95);
  }

  function drawMenu() {
    ctx.save();
    ctx.fillStyle = "rgba(10, 8, 12, 0.46)";
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff1c2";
    ctx.font = "900 52px Inter, system-ui, sans-serif";
    ctx.fillText("FORGEFALL", W / 2, 210);
    ctx.font = "800 25px Inter, system-ui, sans-serif";
    ctx.fillStyle = "#ffd06c";
    ctx.fillText("Boss Duel", W / 2, 248);
    ctx.font = "700 18px Inter, system-ui, sans-serif";
    ctx.fillStyle = "#f7dfb7";
    ctx.fillText("WASD move  |  Mouse aim and shoot  |  Space roll through bullets", W / 2, 314);
    ctx.fillText("Click or press Enter to start", W / 2, 356);
    ctx.font = "600 14px Inter, system-ui, sans-serif";
    ctx.fillStyle = "#ddc4a0";
    ctx.fillText("Break the core before the arena fills with fire.", W / 2, 389);
    drawSprite("player", W / 2 - 150, 485, 0.46, -0.2, 1);
    drawSprite("boss", W / 2 + 135, 475, 0.37, 0, 1);
    ctx.restore();
  }

  function drawPanel(title, line1, line2) {
    ctx.save();
    ctx.fillStyle = "rgba(9, 8, 12, 0.62)";
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff1c2";
    ctx.font = "900 42px Inter, system-ui, sans-serif";
    ctx.fillText(title, W / 2, 300);
    ctx.font = "800 19px Inter, system-ui, sans-serif";
    ctx.fillStyle = "#ffd06c";
    ctx.fillText(line1, W / 2, 348);
    ctx.font = "700 15px Inter, system-ui, sans-serif";
    ctx.fillStyle = "#f1d7ac";
    ctx.fillText(line2, W / 2, 381);
    ctx.restore();
  }

  function clampToArena(entity, radius) {
    const dx = entity.x - ARENA.x;
    const dy = entity.y - ARENA.y;
    const d = Math.hypot(dx, dy);
    const max = ARENA.r - radius;
    if (d > max) {
      entity.x = ARENA.x + (dx / d) * max;
      entity.y = ARENA.y + (dy / d) * max;
    }
  }

  function roundRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function dist(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function renderGameToText() {
    const p = state.player;
    const boss = state.boss;
    return JSON.stringify({
      note: "Coordinate system: origin top-left, x right, y down. Canvas 960x720.",
      mode: state.mode,
      time: Number(state.time.toFixed(2)),
      player: {
        x: Math.round(p.x),
        y: Math.round(p.y),
        hp: p.hp,
        maxHp: p.maxHp,
        aimRadians: Number(p.aim.toFixed(2)),
        rolling: p.rollTimer > 0,
        invincible: isPlayerInvincible(),
        rollCooldown: Number(p.rollCooldown.toFixed(2)),
      },
      boss: {
        x: Math.round(boss.x),
        y: Math.round(boss.y),
        hp: Math.round(boss.hp),
        maxHp: boss.maxHp,
        enraged: boss.hp < boss.maxHp * 0.5,
        pattern: ["radial", "aimed", "spiral", "hazards"][state.bossPatternIndex],
      },
      counts: {
        playerBullets: state.playerBullets.length,
        bossBullets: state.bossBullets.length,
        hazards: state.hazards.length,
        pickups: state.pickups.length,
      },
      mouse: { x: Math.round(mouse.x), y: Math.round(mouse.y), down: mouse.down },
    });
  }

  window.render_game_to_text = renderGameToText;
  window.advanceTime = (ms) => {
    manualStepping = true;
    const steps = Math.max(1, Math.round(ms / (1000 / 60)));
    for (let i = 0; i < steps; i++) update(1 / 60);
    render();
  };

  function frame(now) {
    if (!manualStepping) {
      const dt = (now - lastTime) / 1000;
      update(dt);
      render();
    } else {
      render();
    }
    lastTime = now;
    requestAnimationFrame(frame);
  }

  arenaImage.addEventListener("load", render);
  sprites.addEventListener("load", render);
  render();
  requestAnimationFrame(frame);
})();
