"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function ramp(value: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function mix(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTexture(width: number, height: number, paint: (draw: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const draw = canvas.getContext("2d");
  if (!draw) return null;
  paint(draw);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function cellTexture() {
  return canvasTexture(256, 160, (draw) => {
    draw.fillStyle = "#16324d";
    draw.fillRect(0, 0, 256, 160);
    draw.strokeStyle = "#8eb4d4";
    draw.lineWidth = 3;
    for (let column = 1; column < 6; column += 1) {
      draw.beginPath();
      draw.moveTo(column * 42.6, 6);
      draw.lineTo(column * 42.6, 154);
      draw.stroke();
    }
    for (let row = 1; row < 4; row += 1) {
      draw.beginPath();
      draw.moveTo(6, row * 40);
      draw.lineTo(250, row * 40);
      draw.stroke();
    }
    const shine = draw.createLinearGradient(0, 0, 256, 160);
    shine.addColorStop(0, "rgba(255,255,255,0.28)");
    shine.addColorStop(0.45, "rgba(255,255,255,0)");
    draw.fillStyle = shine;
    draw.fillRect(0, 0, 256, 160);
  });
}

function rayTexture() {
  return canvasTexture(64, 256, (draw) => {
    const vertical = draw.createLinearGradient(0, 0, 0, 256);
    vertical.addColorStop(0, "rgba(255, 236, 206, 0.05)");
    vertical.addColorStop(0.18, "rgba(255, 228, 186, 0.95)");
    vertical.addColorStop(1, "rgba(255, 214, 160, 0.05)");
    draw.fillStyle = vertical;
    draw.fillRect(0, 0, 64, 256);
    const horizontal = draw.createLinearGradient(0, 0, 64, 0);
    horizontal.addColorStop(0, "rgba(0, 0, 0, 0.65)");
    horizontal.addColorStop(0.5, "rgba(0, 0, 0, 0)");
    horizontal.addColorStop(1, "rgba(0, 0, 0, 0.65)");
    draw.fillStyle = horizontal;
    draw.globalCompositeOperation = "destination-in";
    draw.fillRect(0, 0, 64, 256);
  });
}

function sunTexture() {
  return canvasTexture(128, 128, (draw) => {
    const glow = draw.createRadialGradient(64, 64, 6, 64, 64, 64);
    glow.addColorStop(0, "rgba(255, 248, 230, 1)");
    glow.addColorStop(0.28, "rgba(255, 214, 150, 0.9)");
    glow.addColorStop(1, "rgba(255, 196, 120, 0)");
    draw.fillStyle = glow;
    draw.fillRect(0, 0, 128, 128);
  });
}

function woodTexture(repeatX: number, repeatY: number) {
  const texture = canvasTexture(256, 256, (draw) => {
    const rand = seeded(11);
    draw.fillStyle = "#7a5238";
    draw.fillRect(0, 0, 256, 256);
    const tones = ["#8d6244", "#6e4a32", "#9a6d4c", "#754e36", "#81583c"];
    tones.forEach((tone, index) => {
      draw.fillStyle = tone;
      draw.fillRect(0, index * 51, 256, 51);
      draw.strokeStyle = "rgba(48, 28, 16, 0.45)";
      draw.lineWidth = 2;
      draw.beginPath();
      draw.moveTo(0, index * 51);
      draw.lineTo(256, index * 51);
      draw.stroke();
    });
    draw.strokeStyle = "rgba(92, 58, 36, 0.35)";
    draw.lineWidth = 1;
    for (let line = 0; line < 34; line += 1) {
      const y = (line * 37) % 256;
      draw.beginPath();
      draw.moveTo(0, y);
      draw.bezierCurveTo(70, y + 4, 150, y - 3, 256, y + 2);
      draw.stroke();
    }
    draw.fillStyle = "rgba(58, 34, 20, 0.28)";
    for (let knot = 0; knot < 5; knot += 1) {
      draw.beginPath();
      draw.ellipse(40 + rand() * 180, 20 + rand() * 210, 7, 4, rand(), 0, Math.PI * 2);
      draw.fill();
    }
  });
  if (!texture) return null;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.anisotropy = 8;
  return texture;
}

function drawSunIcon(draw: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string, rough: boolean) {
  const rand = seeded(Math.round(x + y));
  draw.strokeStyle = color;
  draw.fillStyle = color;
  draw.lineWidth = rough ? 8 : 10;
  draw.lineCap = "round";
  if (rough) {
    draw.beginPath();
    for (let step = 0; step <= 20; step += 1) {
      const angle = (step / 20) * Math.PI * 2;
      const wobble = radius + (rand() - 0.5) * 8;
      const px = x + Math.cos(angle) * wobble;
      const py = y + Math.sin(angle) * wobble;
      if (step === 0) draw.moveTo(px, py);
      else draw.lineTo(px, py);
    }
    draw.stroke();
  } else {
    draw.beginPath();
    draw.arc(x, y, radius * 0.72, 0, Math.PI * 2);
    draw.fill();
  }
  for (let ray = 0; ray < 8; ray += 1) {
    const angle = (ray / 8) * Math.PI * 2 + 0.2;
    const inner = rough ? radius * 1.15 : radius * 0.95;
    const outer = radius * 1.7;
    draw.beginPath();
    draw.moveTo(x + Math.cos(angle) * inner, y + Math.sin(angle) * inner);
    draw.lineTo(x + Math.cos(angle) * outer, y + Math.sin(angle) * outer);
    draw.stroke();
  }
}

function drawArrowIcon(draw: CanvasRenderingContext2D, x: number, y: number, color: string) {
  draw.strokeStyle = color;
  draw.fillStyle = color;
  draw.lineWidth = 10;
  draw.lineCap = "round";
  draw.beginPath();
  draw.moveTo(x, y);
  draw.lineTo(x + 78, y);
  draw.stroke();
  draw.beginPath();
  draw.moveTo(x + 62, y - 18);
  draw.lineTo(x + 96, y);
  draw.lineTo(x + 62, y + 18);
  draw.fill();
}

function drawHouseIcon(draw: CanvasRenderingContext2D, x: number, y: number, color: string, filled: boolean) {
  draw.strokeStyle = color;
  draw.fillStyle = color;
  draw.lineWidth = filled ? 6 : 8;
  draw.lineJoin = "round";
  draw.beginPath();
  draw.moveTo(x, y + 48);
  draw.lineTo(x + 58, y);
  draw.lineTo(x + 116, y + 48);
  draw.closePath();
  if (filled) draw.fill();
  else draw.stroke();
  if (filled) {
    draw.fillStyle = "#d7e7fb";
    draw.fillRect(x + 16, y + 48, 84, 70);
    draw.fillStyle = "#2f6fbe";
    for (let column = 0; column < 3; column += 1) {
      for (let row = 0; row < 2; row += 1) {
        draw.fillRect(x + 28 + column * 24, y + 16 + row * 16, 18, 12);
      }
    }
    draw.fillStyle = "#d4b483";
    draw.fillRect(x + 48, y + 78, 22, 40);
  } else {
    draw.strokeRect(x + 16, y + 48, 84, 70);
    draw.strokeRect(x + 46, y + 78, 24, 40);
    draw.strokeStyle = color;
    for (let column = 0; column < 3; column += 1) {
      for (let row = 0; row < 2; row += 1) {
        draw.strokeRect(x + 30 + column * 22, y + 18 + row * 14, 16, 10);
      }
    }
  }
}

function drawBulbIcon(draw: CanvasRenderingContext2D, x: number, y: number, lit: boolean) {
  if (lit) {
    const glow = draw.createRadialGradient(x, y, 4, x, y, 78);
    glow.addColorStop(0, "rgba(255, 236, 196, 0.95)");
    glow.addColorStop(1, "rgba(255, 214, 150, 0)");
    draw.fillStyle = glow;
    draw.beginPath();
    draw.arc(x, y, 78, 0, Math.PI * 2);
    draw.fill();
    draw.fillStyle = "#fff6df";
  } else {
    draw.strokeStyle = "#f4ece3";
    draw.lineWidth = 8;
  }
  draw.beginPath();
  draw.arc(x, y, 34, 0, Math.PI * 2);
  if (lit) draw.fill();
  else draw.stroke();
  draw.fillStyle = lit ? "#d4b483" : "#f4ece3";
  draw.fillRect(x - 14, y + 30, 28, 10);
  draw.fillRect(x - 16, y + 42, 32, 8);
  if (!lit) {
    draw.strokeStyle = "#f4ece3";
    draw.strokeRect(x - 14, y + 30, 28, 10);
  }
}

function boardTextures() {
  const chalk = canvasTexture(1024, 576, (draw) => {
    const rand = seeded(4);
    draw.fillStyle = "#1c4d3c";
    draw.fillRect(0, 0, 1024, 576);
    for (let dust = 0; dust < 700; dust += 1) {
      draw.fillStyle = `rgba(244, 236, 227, ${rand() * 0.16})`;
      draw.fillRect(rand() * 1024, rand() * 576, rand() * 2.4, rand() * 2.4);
    }
    draw.fillStyle = "rgba(255,255,255,0.04)";
    draw.fillRect(70, 40, 880, 470);
    const ink = "#f4ece3";
    drawSunIcon(draw, 150, 250, 58, ink, true);
    drawArrowIcon(draw, 230, 250, ink);
    drawHouseIcon(draw, 360, 200, ink, false);
    drawArrowIcon(draw, 540, 270, ink);
    drawBulbIcon(draw, 760, 250, false);
    draw.strokeStyle = "rgba(244,236,227,0.75)";
    draw.lineWidth = 5;
    draw.lineCap = "round";
    for (let line = 0; line < 4; line += 1) {
      const y = 470 + line * 16;
      draw.beginPath();
      draw.moveTo(88, y + rand() * 4);
      draw.lineTo(250 + rand() * 40, y + rand() * 4);
      draw.stroke();
    }
  });
  const screen = canvasTexture(1024, 576, (draw) => {
    draw.fillStyle = "#141210";
    draw.fillRect(0, 0, 1024, 576);
    draw.fillStyle = "#102033";
    draw.fillRect(28, 28, 968, 520);
    const bar = draw.createLinearGradient(0, 28, 0, 78);
    bar.addColorStop(0, "#1c3148");
    bar.addColorStop(1, "#102033");
    draw.fillStyle = bar;
    draw.fillRect(28, 28, 968, 52);
    draw.fillStyle = "#8dbe74";
    draw.beginPath();
    draw.arc(70, 54, 7, 0, Math.PI * 2);
    draw.fill();
    drawSunIcon(draw, 150, 270, 58, "#f0c14a", false);
    drawArrowIcon(draw, 230, 270, "#d4b483");
    drawHouseIcon(draw, 360, 210, "#f4ece3", true);
    drawArrowIcon(draw, 540, 290, "#d4b483");
    drawBulbIcon(draw, 760, 270, true);
    const gloss = draw.createLinearGradient(80, 40, 520, 520);
    gloss.addColorStop(0, "rgba(255,255,255,0.16)");
    gloss.addColorStop(0.35, "rgba(255,255,255,0)");
    draw.fillStyle = gloss;
    draw.fillRect(28, 28, 968, 520);
  });
  return { chalk, screen };
}

function headTexture(hex: string) {
  return canvasTexture(512, 256, (draw) => {
    draw.fillStyle = "#1a1412";
    draw.fillRect(0, 0, 512, 256);
    draw.fillStyle = hex;
    draw.beginPath();
    draw.ellipse(256, 148, 58, 72, 0, 0, Math.PI * 2);
    draw.fill();
    const shade = draw.createLinearGradient(200, 80, 312, 220);
    shade.addColorStop(0, "rgba(255,255,255,0.14)");
    shade.addColorStop(0.55, "rgba(255,255,255,0)");
    shade.addColorStop(1, "rgba(40,18,10,0.28)");
    draw.fillStyle = shade;
    draw.beginPath();
    draw.ellipse(256, 148, 58, 72, 0, 0, Math.PI * 2);
    draw.fill();
    const hairline = draw.createLinearGradient(0, 78, 0, 112);
    hairline.addColorStop(0, "#1a1412");
    hairline.addColorStop(1, "rgba(26,20,18,0)");
    draw.fillStyle = hairline;
    draw.fillRect(198, 78, 116, 34);

    const eye = (x: number) => {
      draw.fillStyle = "rgba(40,18,10,0.16)";
      draw.beginPath();
      draw.ellipse(x, 132, 16, 9, 0, 0, Math.PI * 2);
      draw.fill();
      draw.strokeStyle = "#1a1412";
      draw.lineWidth = 2.4;
      draw.lineCap = "round";
      draw.beginPath();
      draw.moveTo(x - 13, 118);
      draw.quadraticCurveTo(x - 2, 112, x + 12, 120);
      draw.stroke();
      draw.fillStyle = "#f7f3ee";
      draw.beginPath();
      draw.ellipse(x, 134, 9, 4.2, 0, 0, Math.PI * 2);
      draw.fill();
      draw.fillStyle = "#3d2b22";
      draw.beginPath();
      draw.ellipse(x + 0.5, 134.5, 3.1, 3.4, 0, 0, Math.PI * 2);
      draw.fill();
      draw.fillStyle = "#140f0c";
      draw.beginPath();
      draw.arc(x + 0.6, 134.6, 1.5, 0, Math.PI * 2);
      draw.fill();
      draw.strokeStyle = "rgba(24,14,10,0.9)";
      draw.lineWidth = 1.5;
      draw.beginPath();
      draw.moveTo(x - 10, 131);
      draw.quadraticCurveTo(x, 126, x + 10, 131);
      draw.stroke();
    };
    eye(232);
    eye(280);

    draw.strokeStyle = "rgba(55,28,16,0.55)";
    draw.lineWidth = 1.8;
    draw.lineCap = "round";
    draw.beginPath();
    draw.moveTo(256, 140);
    draw.quadraticCurveTo(250, 158, 244, 166);
    draw.quadraticCurveTo(256, 172, 268, 166);
    draw.stroke();

    draw.fillStyle = "#8d5148";
    draw.beginPath();
    draw.moveTo(240, 192);
    draw.quadraticCurveTo(256, 184, 272, 192);
    draw.quadraticCurveTo(256, 202, 240, 192);
    draw.fill();
    draw.strokeStyle = "rgba(70,32,28,0.65)";
    draw.lineWidth = 1;
    draw.beginPath();
    draw.moveTo(244, 193);
    draw.quadraticCurveTo(256, 196, 268, 193);
    draw.stroke();
  });
}

export function HouseStory() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const scroll = scrollRef.current;
    if (!host || !scroll) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];
    const geo = (value: THREE.BufferGeometry) => {
      geometries.push(value);
      return value;
    };
    const mat = <T extends THREE.Material>(value: T) => {
      materials.push(value);
      return value;
    };
    const keep = (texture: THREE.Texture | null) => {
      if (texture) textures.push(texture);
      return texture;
    };

    const plaster = mat(new THREE.MeshStandardMaterial({ color: 0xd8d0c3, roughness: 0.92 }));
    const dadoMat = mat(new THREE.MeshStandardMaterial({ color: 0xc3b49f, roughness: 0.9 }));
    const parapetMat = mat(new THREE.MeshStandardMaterial({ color: 0xb7b1a4, roughness: 0.9 }));
    const ceilingMat = mat(new THREE.MeshStandardMaterial({ color: 0xcfc6b8, roughness: 0.88 }));
    const floorWood = keep(woodTexture(2.4, 5));
    const deskWood = keep(woodTexture(1, 1));
    const floorMat = mat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: floorWood ?? undefined,
        roughness: 0.82,
        emissive: 0xffe2c4,
        emissiveIntensity: 0,
      }),
    );
    const woodMat = mat(
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: deskWood ?? undefined, roughness: 0.68, metalness: 0.04 }),
    );
    const brass = mat(new THREE.MeshStandardMaterial({ color: 0xd4b483, metalness: 0.72, roughness: 0.28 }));
    const steel = mat(new THREE.MeshStandardMaterial({ color: 0x5d6368, metalness: 0.78, roughness: 0.32 }));
    const doorMat = mat(new THREE.MeshStandardMaterial({ color: 0x4a3428, roughness: 0.72, metalness: 0.08 }));
    const bladeMat = mat(new THREE.MeshStandardMaterial({ color: 0x2e2b28, roughness: 0.4, metalness: 0.45 }));
    const batteryBody = mat(new THREE.MeshStandardMaterial({ color: 0x2a2826, roughness: 0.62, metalness: 0.28 }));
    const cells = keep(cellTexture());
    const glass = mat(
      new THREE.MeshStandardMaterial({
        color: 0xe7eef8,
        map: cells ?? undefined,
        metalness: 0.25,
        roughness: 0.22,
        emissive: 0x8fb4de,
        emissiveIntensity: 0.12,
        side: THREE.DoubleSide,
      }),
    );
    const paneMat = mat(
      new THREE.MeshStandardMaterial({
        color: 0xc5d4e4,
        roughness: 0.14,
        metalness: 0.12,
        transparent: true,
        opacity: 0.72,
        emissive: 0xffe2c4,
        emissiveIntensity: 0,
      }),
    );
    const bulbMat = mat(
      new THREE.MeshStandardMaterial({
        color: 0xfff6e8,
        emissive: 0xffe2c4,
        emissiveIntensity: 0,
        roughness: 0.22,
      }),
    );
    const tubeMat = mat(
      new THREE.MeshStandardMaterial({
        color: 0x2a2826,
        emissive: 0xfff4e0,
        emissiveIntensity: 0,
        roughness: 0.35,
      }),
    );
    const chargeMat = mat(
      new THREE.MeshStandardMaterial({
        color: 0xd4b483,
        emissive: 0xd4b483,
        emissiveIntensity: 0.2,
        metalness: 0.35,
        roughness: 0.4,
      }),
    );
    const lineMat = mat(
      new THREE.MeshStandardMaterial({
        color: 0xd4b483,
        emissive: 0xffe2c4,
        emissiveIntensity: 0,
        metalness: 0.4,
        roughness: 0.35,
      }),
    );
    const boards = boardTextures();
    const chalkMap = keep(boards.chalk);
    const screenMap = keep(boards.screen);
    const chalkMat = mat(
      new THREE.MeshBasicMaterial({ map: chalkMap ?? undefined, transparent: true, toneMapped: false }),
    );
    const screenMat = mat(
      new THREE.MeshBasicMaterial({
        map: screenMap ?? undefined,
        transparent: true,
        opacity: 0,
        toneMapped: false,
      }),
    );
    const scanMat = mat(
      new THREE.MeshBasicMaterial({
        color: 0xfff6e4,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
    const ledMat = mat(
      new THREE.MeshStandardMaterial({ color: 0x3a2e24, emissive: 0x8dbe74, emissiveIntensity: 0, roughness: 0.4 }),
    );
    const shirtMat = mat(new THREE.MeshStandardMaterial({ color: 0xf6f1e7, roughness: 0.78 }));
    const shirtAlt = mat(new THREE.MeshStandardMaterial({ color: 0xd5dde8, roughness: 0.78 }));
    const navy = mat(new THREE.MeshStandardMaterial({ color: 0x1d3a66, roughness: 0.8 }));
    const teacherCloth = mat(new THREE.MeshStandardMaterial({ color: 0x6d4038, roughness: 0.72 }));
    const teacherLower = mat(new THREE.MeshStandardMaterial({ color: 0x3a322c, roughness: 0.8 }));
    const skinTones = [0xc48a62, 0xa86b45, 0x8d5a3c, 0xd4a574].map((color) =>
      mat(new THREE.MeshStandardMaterial({ color, roughness: 0.64 })),
    );
    const teacherSkin = mat(new THREE.MeshStandardMaterial({ color: 0xc4956a, roughness: 0.62 }));
    const hairMat = mat(new THREE.MeshStandardMaterial({ color: 0x1a1412, roughness: 0.88 }));
    const shoeMat = mat(new THREE.MeshStandardMaterial({ color: 0x241c18, roughness: 0.55, metalness: 0.12 }));
    const paperMat = mat(new THREE.MeshStandardMaterial({ color: 0xf7f1e4, roughness: 0.85 }));
    const cordMat = mat(new THREE.MeshStandardMaterial({ color: 0x2a241e, roughness: 0.6 }));

    const root = new THREE.Group();
    scene.add(root);

    const put = (w: number, h: number, d: number, x: number, y: number, z: number, material: THREE.Material) => {
      const mesh = new THREE.Mesh(geo(new THREE.BoxGeometry(w, h, d)), material);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      root.add(mesh);
      return mesh;
    };

    put(3.9, 0.16, 3.15, 0, 0.08, 0, parapetMat);
    put(3.5, 1.55, 0.1, 0, 0.94, -1.4, plaster);
    put(0.1, 1.55, 2.7, -1.75, 0.94, 0, plaster);
    put(0.1, 1.55, 2.7, 1.75, 0.94, 0, plaster);
    put(3.2, 0.46, 0.025, 0, 0.5, -1.328, dadoMat);
    put(0.025, 0.46, 2.15, -1.678, 0.5, -0.05, dadoMat);
    put(0.025, 0.46, 2.15, 1.678, 0.5, -0.05, dadoMat);
    put(3.22, 0.055, 0.04, 0, 0.28, -1.318, woodMat);
    put(0.04, 0.055, 2.15, -1.668, 0.28, -0.05, woodMat);
    put(0.04, 0.055, 2.15, 1.668, 0.28, -0.05, woodMat);
    put(0.12, 1.55, 0.12, -1.68, 0.94, 1.32, plaster);
    put(0.12, 1.55, 0.12, 1.68, 0.94, 1.32, plaster);
    put(3.28, 0.08, 0.1, 0, 0.2, 1.32, plaster);
    const floor = put(3.28, 0.08, 2.48, 0, 0.18, -0.02, floorMat);
    floor.receiveShadow = true;
    put(0.045, 1.12, 0.62, 1.8, 0.74, 0.42, doorMat);
    put(0.02, 0.16, 0.04, 1.77, 0.7, 0.16, brass);
    put(0.04, 0.64, 0.8, 1.78, 1.06, -0.48, brass);
    put(0.02, 0.5, 0.62, 1.8, 1.06, -0.48, paneMat);
    put(0.015, 0.5, 0.02, 1.8, 1.06, -0.48, brass);
    put(0.015, 0.02, 0.62, 1.8, 1.06, -0.48, brass);
    put(0.07, 0.035, 0.78, 1.74, 0.74, -0.48, parapetMat);

    put(3.95, 0.1, 3.2, 0, 1.78, 0, ceilingMat);
    put(3.95, 0.22, 0.08, 0, 1.96, -1.56, parapetMat);
    put(3.95, 0.22, 0.08, 0, 1.96, 1.56, parapetMat);
    put(0.08, 0.22, 3.05, -1.96, 1.96, 0, parapetMat);
    put(0.08, 0.22, 3.05, 1.96, 1.96, 0, parapetMat);
    put(0.72, 0.38, 0.58, -1.2, 2.08, 0.82, parapetMat);

    const paneGeo = geo(new THREE.PlaneGeometry(1.16, 0.72));
    const longGeo = geo(new THREE.BoxGeometry(1.28, 0.045, 0.05));
    const shortGeo = geo(new THREE.BoxGeometry(0.05, 0.045, 0.78));
    const legGeo = geo(new THREE.BoxGeometry(0.04, 0.14, 0.04));
    const addModule = (x: number, z: number) => {
      const group = new THREE.Group();
      const pane = new THREE.Mesh(paneGeo, glass);
      pane.rotation.x = -Math.PI / 2;
      pane.position.y = 0.03;
      pane.castShadow = true;
      pane.receiveShadow = true;
      const north = new THREE.Mesh(longGeo, brass);
      const south = new THREE.Mesh(longGeo, brass);
      north.position.set(0, 0.02, -0.385);
      south.position.set(0, 0.02, 0.385);
      const west = new THREE.Mesh(shortGeo, brass);
      const east = new THREE.Mesh(shortGeo, brass);
      west.position.set(-0.615, 0.02, 0);
      east.position.set(0.615, 0.02, 0);
      const legA = new THREE.Mesh(legGeo, brass);
      const legB = new THREE.Mesh(legGeo, brass);
      legA.position.set(-0.4, -0.06, 0.2);
      legB.position.set(0.4, -0.06, -0.2);
      group.add(pane, north, south, west, east, legA, legB);
      group.position.set(x, 2.02, z);
      group.rotation.x = -0.18;
      group.scale.setScalar(0.64);
      group.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
      root.add(group);
    };
    for (let column = 0; column < 3; column += 1) {
      for (let row = 0; row < 2; row += 1) {
        addModule(-0.35 + column * 0.9, -0.48 + row * 0.72);
      }
    }

    put(0.42, 0.46, 0.26, -1.42, 0.45, 0.55, batteryBody);
    const charge = put(0.26, 0.3, 0.035, -1.42, 0.44, 0.7, chargeMat);
    put(0.025, 0.62, 0.025, -1.5, 1.2, 0.2, lineMat);

    const fan = new THREE.Group();
    fan.position.set(-1.12, 1.55, 0.22);
    const hub = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 20)), brass);
    hub.castShadow = true;
    fan.add(hub);
    const bladeGeo = geo(new THREE.BoxGeometry(0.38, 0.012, 0.09));
    for (let blade = 0; blade < 3; blade += 1) {
      const arm = new THREE.Group();
      arm.rotation.y = (blade / 3) * Math.PI * 2 + 0.4;
      const leaf = new THREE.Mesh(bladeGeo, bladeMat);
      leaf.position.x = 0.22;
      leaf.castShadow = true;
      arm.add(leaf);
      fan.add(arm);
    }
    const canopy = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.07, 0.1, 0.045, 16)), brass);
    canopy.position.y = 0.07;
    fan.add(canopy);
    root.add(fan);
    put(0.02, 0.16, 0.02, -1.12, 1.66, 0.22, brass);

    const bulb = new THREE.Mesh(geo(new THREE.SphereGeometry(0.05, 24, 16)), bulbMat);
    bulb.position.set(-1.12, 1.34, 0.22);
    bulb.scale.y = 1.18;
    bulb.castShadow = false;
    root.add(bulb);
    put(0.045, 0.04, 0.045, -1.12, 1.4, 0.22, brass);
    put(0.012, 0.12, 0.012, -1.12, 1.46, 0.22, cordMat);
    put(0.7, 0.035, 0.07, 0.35, 1.7, 1.15, tubeMat);
    put(0.76, 0.018, 0.09, 0.35, 1.725, 1.15, steel);
    const glowMat = mat(
      new THREE.SpriteMaterial({
        map: keep(sunTexture()) ?? undefined,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0,
        toneMapped: false,
      }),
    );
    const glow = new THREE.Sprite(glowMat);
    glow.position.set(-1.12, 1.33, 0.22);
    glow.scale.set(0.01, 0.01, 1);
    scene.add(glow);

    const boardX = 0.18;
    const boardY = 1.22;
    const boardZ = -1.3;
    const boardW = 1.72;
    const boardH = 0.96;
    put(boardW + 0.16, boardH + 0.16, 0.07, boardX, boardY, boardZ - 0.01, woodMat);
    const chalkPlane = new THREE.Mesh(geo(new THREE.PlaneGeometry(boardW, boardH)), chalkMat);
    chalkPlane.position.set(boardX, boardY, boardZ + 0.035);
    chalkPlane.castShadow = false;
    root.add(chalkPlane);
    const screenPlane = new THREE.Mesh(geo(new THREE.PlaneGeometry(boardW, boardH)), screenMat);
    screenPlane.position.set(boardX, boardY, boardZ + 0.05);
    screenPlane.castShadow = false;
    root.add(screenPlane);
    const scan = new THREE.Mesh(geo(new THREE.PlaneGeometry(boardW - 0.08, 0.035)), scanMat);
    scan.position.set(boardX, boardY + boardH * 0.42, boardZ + 0.06);
    root.add(scan);
    const led = new THREE.Mesh(geo(new THREE.SphereGeometry(0.015, 12, 8)), ledMat);
    led.position.set(boardX + boardW * 0.46, boardY - boardH * 0.56, boardZ + 0.05);
    root.add(led);
    put(boardW + 0.22, 0.045, 0.1, boardX, boardY - boardH * 0.5 - 0.05, boardZ + 0.05, woodMat);
    const chalkStick = new THREE.Mesh(geo(new THREE.CapsuleGeometry(0.012, 0.07, 3, 6)), shirtMat);
    chalkStick.rotation.z = Math.PI / 2;
    chalkStick.position.set(boardX - 0.42, boardY - boardH * 0.5 - 0.02, boardZ + 0.1);
    root.add(chalkStick);
    const chalkStickB = new THREE.Mesh(geo(new THREE.CapsuleGeometry(0.011, 0.055, 3, 6)), brass);
    chalkStickB.rotation.z = Math.PI / 2;
    chalkStickB.position.set(boardX - 0.28, boardY - boardH * 0.5 - 0.02, boardZ + 0.1);
    root.add(chalkStickB);
    put(0.14, 0.045, 0.055, boardX + 0.48, boardY - boardH * 0.5 - 0.015, boardZ + 0.1, navy);

    const dressHead = (skull: THREE.Mesh, hex: string) => {
      const map = keep(headTexture(hex));
      const source = skull.material as THREE.MeshStandardMaterial;
      const headMat = mat(source.clone());
      headMat.map = map ?? null;
      headMat.color.set(0xffffff);
      headMat.roughness = 0.68;
      skull.material = headMat;
      skull.rotation.y = -Math.PI / 2;
    };

    type PupilRig = {
      group: THREE.Group;
      spine: THREE.Group;
      head: THREE.Group;
      leftArm: THREE.Group;
      rightArm: THREE.Group;
      phase: number;
      glance: number;
      facing: number;
      hunch: number;
    };
    const pupils: PupilRig[] = [];
    const upperGeo = geo(new THREE.CapsuleGeometry(0.02, 0.07, 4, 8));
    const foreGeo = geo(new THREE.CapsuleGeometry(0.016, 0.055, 4, 8));
    const handGeo = geo(new THREE.BoxGeometry(0.03, 0.016, 0.012));
    const torsoGeo = geo(new THREE.CapsuleGeometry(0.068, 0.1, 5, 10));
    const headGeo = geo(new THREE.SphereGeometry(0.05, 20, 14));
    const hairGeo = geo(new THREE.SphereGeometry(0.052, 16, 12));
    const bunGeo = geo(new THREE.SphereGeometry(0.028, 12, 10));
    const neckGeo = geo(new THREE.CylinderGeometry(0.02, 0.024, 0.05, 8));
    const thighGeo = geo(new THREE.CapsuleGeometry(0.022, 0.1, 3, 6));
    const shinGeo = geo(new THREE.CapsuleGeometry(0.018, 0.11, 3, 6));

    const makeArm = (side: number, shirt: THREE.Material, skin: THREE.Material) => {
      const arm = new THREE.Group();
      arm.position.set(side * 0.1, 0.16, 0.01);
      const upper = new THREE.Mesh(upperGeo, shirt);
      upper.position.y = -0.055;
      upper.castShadow = true;
      const elbow = new THREE.Group();
      elbow.position.y = -0.1;
      const fore = new THREE.Mesh(foreGeo, shirt);
      fore.position.y = -0.045;
      fore.castShadow = true;
      const hand = new THREE.Mesh(handGeo, skin);
      hand.position.set(0, -0.088, 0.002);
      hand.castShadow = true;
      elbow.add(fore, hand);
      arm.add(upper, elbow);
      arm.userData.elbow = elbow;
      return arm;
    };

    const seats = [
      { x: -0.32, z: 0.02, bun: false, tone: 0, hex: "#c48a62", shirt: shirtMat, phase: 0.2, glance: 0.16, facing: 0.08, hunch: -0.42 },
      { x: 0.4, z: 0.02, bun: true, tone: 1, hex: "#a86b45", shirt: shirtAlt, phase: 1.5, glance: -0.18, facing: -0.1, hunch: -0.5 },
      { x: -0.32, z: 0.58, bun: true, tone: 2, hex: "#8d5a3c", shirt: shirtMat, phase: 2.8, glance: 0.1, facing: 0.14, hunch: -0.36 },
      { x: 0.4, z: 0.58, bun: false, tone: 3, hex: "#d4a574", shirt: shirtMat, phase: 4.1, glance: -0.12, facing: -0.06, hunch: -0.48 },
    ];

    const addBench = (z: number) => {
      put(1.28, 0.045, 0.28, 0.04, 0.46, z, woodMat);
      (
        [
          [-0.5, -0.1],
          [0.56, -0.1],
          [-0.5, 0.1],
          [0.56, 0.1],
        ] as const
      ).forEach(([lx, lz]) => {
        put(0.028, 0.24, 0.028, 0.04 + lx, 0.34, z + lz, steel);
      });
    };
    addBench(0.02);
    addBench(0.58);

    const addDesk = (z: number) => {
      const deskZ = z - 0.34;
      const top = 0.56;
      (
        [
          [-0.52, -0.1],
          [0.52, -0.1],
          [-0.52, 0.1],
          [0.52, 0.1],
        ] as const
      ).forEach(([lx, lz]) => {
        put(0.022, top - 0.22, 0.022, 0.04 + lx, 0.22 + (top - 0.22) / 2, deskZ + lz, steel);
      });
      put(1.32, 0.03, 0.3, 0.04, top, deskZ, woodMat);
      put(1.24, 0.1, 0.015, 0.04, top - 0.07, deskZ + 0.13, woodMat);
    };
    addDesk(0.02);
    addDesk(0.58);
    seats.forEach((seat) => {
      const book = put(0.11, 0.012, 0.15, seat.x, 0.582, seat.z - 0.34, paperMat);
      book.rotation.y = seat.glance;
      put(0.012, 0.012, 0.11, seat.x + 0.1, 0.582, seat.z - 0.32, brass);
    });

    seats.forEach((seat) => {
      const skin = skinTones[seat.tone] ?? teacherSkin;
      const group = new THREE.Group();
      group.position.set(seat.x, 0, seat.z);
      group.rotation.y = Math.PI;

      const shorts = new THREE.Mesh(geo(new THREE.BoxGeometry(0.14, 0.06, 0.09)), navy);
      shorts.position.set(0, 0.49, 0.02);
      shorts.scale.set(1.05, 0.85, 1);
      shorts.castShadow = true;
      const leftThigh = new THREE.Mesh(thighGeo, navy);
      const rightThigh = new THREE.Mesh(thighGeo, navy);
      leftThigh.position.set(-0.04, 0.47, 0.1);
      rightThigh.position.set(0.04, 0.47, 0.1);
      leftThigh.rotation.x = Math.PI / 2;
      rightThigh.rotation.x = Math.PI / 2;
      const leftShin = new THREE.Mesh(shinGeo, skin);
      const rightShin = new THREE.Mesh(shinGeo, skin);
      leftShin.position.set(-0.04, 0.36, 0.16);
      rightShin.position.set(0.04, 0.36, 0.16);
      const leftFoot = new THREE.Mesh(geo(new THREE.BoxGeometry(0.045, 0.028, 0.08)), shoeMat);
      const rightFoot = new THREE.Mesh(geo(new THREE.BoxGeometry(0.045, 0.028, 0.08)), shoeMat);
      leftFoot.position.set(-0.04, 0.27, 0.18);
      rightFoot.position.set(0.04, 0.27, 0.18);
      [leftThigh, rightThigh, leftShin, rightShin, leftFoot, rightFoot].forEach((part) => {
        part.castShadow = true;
      });

      const spine = new THREE.Group();
      spine.position.set(0, 0.53, 0.02);
      spine.rotation.x = seat.hunch;
      const torso = new THREE.Mesh(torsoGeo, seat.shirt);
      torso.position.y = 0.08;
      torso.scale.set(1.04, 1.12, 0.9);
      torso.castShadow = true;
      const collar = new THREE.Mesh(geo(new THREE.BoxGeometry(0.07, 0.03, 0.05)), navy);
      collar.position.set(0, 0.19, 0.012);
      const neck = new THREE.Mesh(neckGeo, skin);
      neck.position.y = 0.19;
      const head = new THREE.Group();
      head.position.y = 0.27;
      const skull = new THREE.Mesh(headGeo, skin);
      skull.scale.set(0.92, 1.04, 0.9);
      skull.castShadow = true;
      dressHead(skull, seat.hex);
      const hair = new THREE.Mesh(hairGeo, hairMat);
      hair.position.set(0, 0.028, -0.012);
      hair.scale.set(1.05, 0.58, 1.0);
      head.add(skull, hair);
      if (seat.bun) {
        const bun = new THREE.Mesh(bunGeo, hairMat);
        bun.position.set(0, 0.055, -0.015);
        head.add(bun);
      }
      const left = makeArm(1, seat.shirt, skin);
      const right = makeArm(-1, seat.shirt, skin);
      const shoulders = new THREE.Mesh(geo(new THREE.BoxGeometry(0.2, 0.035, 0.07)), seat.shirt);
      shoulders.position.set(0, 0.145, 0);
      shoulders.castShadow = true;
      spine.add(torso, shoulders, collar, neck, head, left, right);
      group.add(shorts, leftThigh, rightThigh, leftShin, rightShin, leftFoot, rightFoot, spine);
      root.add(group);
      pupils.push({
        group,
        spine,
        head,
        leftArm: left,
        rightArm: right,
        phase: seat.phase,
        glance: seat.glance,
        facing: seat.facing,
        hunch: seat.hunch,
      });
    });

    const teacher = new THREE.Group();
    teacher.position.set(-1.22, 0, -0.72);
    teacher.rotation.y = 0.62;
    const teacherLegGeo = geo(new THREE.CapsuleGeometry(0.03, 0.28, 4, 7));
    const teacherLeftLeg = new THREE.Mesh(teacherLegGeo, teacherLower);
    const teacherRightLeg = new THREE.Mesh(teacherLegGeo, teacherLower);
    teacherLeftLeg.position.set(0.05, 0.4, 0);
    teacherRightLeg.position.set(-0.05, 0.4, 0);
    const teacherShoeL = new THREE.Mesh(geo(new THREE.BoxGeometry(0.06, 0.035, 0.1)), shoeMat);
    const teacherShoeR = new THREE.Mesh(geo(new THREE.BoxGeometry(0.06, 0.035, 0.1)), shoeMat);
    teacherShoeL.position.set(0.05, 0.24, 0.03);
    teacherShoeR.position.set(-0.05, 0.24, 0.03);
    const teacherSpine = new THREE.Group();
    teacherSpine.position.y = 0.58;
    const kurta = new THREE.Mesh(geo(new THREE.CapsuleGeometry(0.095, 0.24, 6, 12)), teacherCloth);
    kurta.position.y = 0.12;
    kurta.castShadow = true;
    const teacherNeck = new THREE.Mesh(neckGeo, teacherSkin);
    teacherNeck.position.y = 0.24;
    const teacherHead = new THREE.Group();
    teacherHead.position.y = 0.32;
    const teacherSkull = new THREE.Mesh(geo(new THREE.SphereGeometry(0.052, 20, 14)), teacherSkin);
    teacherSkull.scale.set(0.94, 1.05, 0.92);
    teacherSkull.castShadow = true;
    dressHead(teacherSkull, "#c4956a");
    const teacherHair = new THREE.Mesh(geo(new THREE.SphereGeometry(0.06, 16, 12)), hairMat);
    teacherHair.position.set(0, 0.026, -0.01);
    teacherHair.scale.set(1.06, 0.55, 1.02);
    const teacherBun = new THREE.Mesh(geo(new THREE.SphereGeometry(0.034, 12, 10)), hairMat);
    teacherBun.position.set(0, 0.055, -0.012);
    teacherHead.add(teacherSkull, teacherHair, teacherBun);
    const teacherShoulders = new THREE.Mesh(geo(new THREE.BoxGeometry(0.24, 0.04, 0.09)), teacherCloth);
    teacherShoulders.position.set(0, 0.16, 0);
    teacherShoulders.castShadow = true;
    const pointArm = makeArm(-1, teacherCloth, teacherSkin);
    pointArm.position.set(-0.12, 0.16, 0.02);
    const pointer = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.006, 0.004, 0.22, 8)), woodMat);
    pointer.rotation.x = 0.85;
    pointer.position.set(0, -0.1, 0.03);
    (pointArm.userData.elbow as THREE.Group).add(pointer);
    const openArm = makeArm(1, teacherCloth, teacherSkin);
    openArm.position.set(0.12, 0.16, 0.02);
    teacherSpine.add(kurta, teacherShoulders, teacherNeck, teacherHead, pointArm, openArm);
    teacher.add(teacherLeftLeg, teacherRightLeg, teacherShoeL, teacherShoeR, teacherSpine);
    teacher.traverse((child) => {
      if (child instanceof THREE.Mesh) child.castShadow = true;
    });
    root.add(teacher);
    put(0.46, 0.03, 0.3, -1.22, 0.58, -0.95, woodMat);
    put(0.1, 0.015, 0.14, -1.22, 0.6, -0.95, paperMat);

    const shadow = new THREE.Mesh(
      geo(new THREE.CircleGeometry(2.8, 48)),
      mat(new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false })),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.02;
    shadow.receiveShadow = false;
    scene.add(shadow);

    const poolMat = mat(
      new THREE.MeshBasicMaterial({
        color: 0xffe2c4,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    const pool = new THREE.Mesh(geo(new THREE.CircleGeometry(0.95, 28)), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0.12, 0.231, 0.62);
    root.add(pool);

    const rays = new THREE.Group();
    const rayMap = keep(rayTexture());
    const rayMat = mat(
      new THREE.MeshBasicMaterial({
        map: rayMap ?? undefined,
        color: 0xffe2c4,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    );
    const rayGeo = geo(new THREE.PlaneGeometry(0.34, 1));
    rayGeo.translate(0, 0.5, 0);
    const sunPos = new THREE.Vector3(-2.5, 4.85, 2.7);
    const rayTargets = [
      [-0.35, 2.08, -0.48],
      [0.55, 2.08, -0.48],
      [1.45, 2.08, -0.1],
      [-0.35, 2.08, 0.24],
      [0.55, 2.08, 0.24],
    ];
    for (const [x, y, z] of rayTargets) {
      const spread = x * 0.04;
      const origin = sunPos.clone().add(new THREE.Vector3(spread, 0, 0));
      const target = new THREE.Vector3(x, y, z);
      const direction = target.sub(origin);
      const length = direction.length();
      const ray = new THREE.Mesh(rayGeo, rayMat);
      ray.scale.y = length;
      ray.position.copy(origin);
      ray.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
      rays.add(ray);
    }
    scene.add(rays);

    const sunMap = keep(sunTexture());
    const sun = new THREE.Sprite(
      mat(
        new THREE.SpriteMaterial({
          map: sunMap ?? undefined,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      ),
    );
    sun.position.copy(sunPos);
    sun.scale.set(1.8, 1.8, 1);
    scene.add(sun);

    const ambient = new THREE.AmbientLight(0xf4ece3, 0.34);
    scene.add(ambient);
    const hemi = new THREE.HemisphereLight(0xfff0dc, 0x8a7d6c, 0.28);
    scene.add(hemi);
    const daylight = new THREE.DirectionalLight(0xffe2c4, 2.35);
    daylight.position.copy(sunPos);
    daylight.castShadow = true;
    daylight.shadow.mapSize.set(1024, 1024);
    daylight.shadow.bias = -0.00035;
    const shadowCam = daylight.shadow.camera as THREE.OrthographicCamera;
    shadowCam.near = 0.5;
    shadowCam.far = 18;
    shadowCam.left = -6;
    shadowCam.right = 6;
    shadowCam.top = 6;
    shadowCam.bottom = -6;
    scene.add(daylight);
    const fill = new THREE.DirectionalLight(0xc5d4ea, 0.55);
    fill.position.set(2.4, 2.2, 5);
    scene.add(fill);
    const roomLight = new THREE.PointLight(0xffe2c4, 0, 6.5, 2);
    roomLight.position.set(0.12, 1.32, 0.7);
    scene.add(roomLight);

    const progressOf = () => {
      if (reduce) return 1;
      const rect = scroll.getBoundingClientRect();
      const total = Math.max(scroll.offsetHeight - window.innerHeight, 1);
      return Math.min(1, Math.max(0, -rect.top / total));
    };

    const outside = new THREE.Vector3();
    const approach = new THREE.Vector3();
    const inside = new THREE.Vector3();
    const lookFar = new THREE.Vector3(0.1, 1.05, -0.05);
    const lookMid = new THREE.Vector3(0.12, 1.08, -0.35);
    const lookNear = new THREE.Vector3(0.04, 1.08, -0.95);
    const camPos = new THREE.Vector3();
    const look = new THREE.Vector3();
    const along = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, t: number, out: THREE.Vector3) => {
      const u = 1 - t;
      out.set(
        u * u * a.x + 2 * u * t * b.x + t * t * c.x,
        u * u * a.y + 2 * u * t * b.y + t * t * c.y,
        u * u * a.z + 2 * u * t * b.z + t * t * c.z,
      );
      return out;
    };

    const phoneMedia = window.matchMedia("(max-width: 899px)");
    let phoneLayout = phoneMedia.matches;
    const onPhone = () => {
      phoneLayout = phoneMedia.matches;
    };
    phoneMedia.addEventListener("change", onPhone);

    const frameCamera = (progress: number) => {
      const phone = phoneLayout;
      const enter = ramp(progress, 0.08, 0.78);
      outside.set(6.1, 4.15, 8.2);
      inside.set(phone ? 0.04 : 0.02, phone ? 1.28 : 1.16, phone ? 2.85 : 1.72);
      approach.copy(outside).lerp(inside, 0.42);
      approach.y = 1.92;
      along(outside, approach, inside, enter, camPos);
      along(lookFar, lookMid, lookNear, enter, look);
      camera.position.copy(camPos);
      camera.lookAt(look);
      camera.fov = phone ? 33 + enter * 13 : 33 + enter * 3;
      camera.updateProjectionMatrix();
    };

    const resize = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      frameCamera(progressOf());
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    let frameId = 0;
    let running = true;
    let shown = progressOf();
    let last = performance.now();
    const clock = new THREE.Clock();
    const restEuler = new THREE.Euler();
    const cheerEuler = new THREE.Euler();
    const restQuat = new THREE.Quaternion();
    const cheerQuat = new THREE.Quaternion();
    const poseArm = (arm: THREE.Group, side: number, amount: number, wave: number) => {
      restEuler.set(-0.85, side * 0.02, side * 0.08, "XYZ");
      cheerEuler.set(-2.05 + wave * 0.12, side * 0.06, side * 0.82, "XYZ");
      arm.quaternion.copy(restQuat.setFromEuler(restEuler)).slerp(cheerQuat.setFromEuler(cheerEuler), amount);
      const elbow = arm.userData.elbow as THREE.Group | undefined;
      if (elbow) elbow.rotation.x = mix(-0.4, -1.2, amount);
    };
    const pointRest = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.4, 0.12, -0.1));
    const pointAt = new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.5, 1.05, -0.08));
    const pointOpen = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.85, 0.2, -0.28));
    const openRest = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.32, -0.04, 0.14));
    const openUp = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.8, -0.1, 0.34));
    const armBlend = new THREE.Quaternion();
    const draw = () => {
      const now = performance.now();
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      const target = progressOf();
      if (reduce) shown = target;
      else shown += (target - shown) * (1 - Math.exp(-delta / 0.42));
      const progress = shown;
      const time = clock.getElapsedTime();
      const sunLevel = ramp(progress, 0.02, 0.34);
      const chargeLevel = ramp(progress, 0.14, 0.46);
      const lightLevel = ramp(progress, 0.3, 0.58);
      const fanLevel = ramp(progress, 0.46, 0.74);
      const boardLevel = ramp(progress, 0.4, 0.7);

      let lamp = lightLevel;
      if (!reduce && lightLevel > 0.08 && lightLevel < 0.45) {
        lamp *= 0.5 + Math.abs(Math.sin(time * 32)) * 0.5;
      }

      rayMat.opacity = sunLevel * 0.95;
      glass.emissiveIntensity = 0.12 + sunLevel * 0.4;
      charge.scale.y = 0.04 + chargeLevel * 0.96;
      charge.position.y = 0.28 + (0.3 * charge.scale.y) / 2;
      chargeMat.emissiveIntensity = 0.15 + chargeLevel * 1.1;
      lineMat.emissiveIntensity = chargeLevel * (reduce ? 0.8 : 0.7 + Math.sin(time * 1.3) * 0.1);
      floorMat.emissiveIntensity = lightLevel * 0.16;
      paneMat.emissiveIntensity = sunLevel * 0.2 + lightLevel * 0.75;
      bulbMat.emissiveIntensity = lamp * 2.4;
      tubeMat.emissiveIntensity = lamp * 2.6;
      tubeMat.color.setScalar(0.16 + lamp * 0.84);
      roomLight.intensity = lamp * 7.5;
      glowMat.opacity = lamp * 0.55;
      const glowSize = 0.06 + lamp * 0.22;
      glow.scale.set(glowSize, glowSize, 1);
      poolMat.opacity = lightLevel * 0.22;
      ambient.intensity = 0.28 + lightLevel * 0.22;

      chalkMat.opacity = 1 - ramp(boardLevel, 0, 0.42);
      screenMat.opacity = ramp(boardLevel, 0.18, 0.82);
      const scanT = ramp(boardLevel, 0.12, 0.62);
      scanMat.opacity = Math.sin(scanT * Math.PI) * 0.85;
      scan.position.y = boardY + boardH * 0.4 - scanT * boardH * 0.8;
      ledMat.emissiveIntensity = ramp(boardLevel, 0.55, 0.85) * 1.4;

      pupils.forEach((pupil, index) => {
        const cheer = ramp(progress, 0.56 + index * 0.03, 0.9 + index * 0.012);
        const sitUp = ramp(cheer, 0, 0.28);
        const turn = ramp(cheer, 0.24, 0.62);
        const armsUp = ramp(cheer, 0.42, 0.88);
        const wave = reduce ? 0 : Math.sin(time * 5.4 + pupil.phase) * 0.16 * armsUp;
        pupil.group.rotation.y = mix(Math.PI, pupil.facing, turn);
        pupil.spine.position.y = 0.53 + sitUp * 0.035;
        pupil.spine.rotation.x = mix(pupil.hunch, -0.04, sitUp);
        pupil.head.rotation.x = mix(-0.38, 0.14, sitUp);
        pupil.head.rotation.y = mix(0, pupil.glance, turn);
        pupil.head.rotation.z = reduce ? 0 : Math.sin(time * 2.1 + pupil.phase) * 0.025 * armsUp;
        poseArm(pupil.leftArm, 1, armsUp, wave);
        poseArm(pupil.rightArm, -1, armsUp, reduce ? 0 : Math.sin(time * 5.4 + pupil.phase + 0.7) * 0.08 * armsUp);
      });

      const classCheer = ramp(progress, 0.62, 0.9);
      const pointing = ramp(boardLevel, 0.1, 0.7) * (1 - classCheer);
      armBlend.copy(pointRest).slerp(pointAt, pointing);
      pointArm.quaternion.copy(armBlend).slerp(pointOpen, classCheer);
      openArm.quaternion.copy(openRest).slerp(openUp, classCheer);
      const pointElbow = pointArm.userData.elbow as THREE.Group;
      const openElbow = openArm.userData.elbow as THREE.Group;
      pointElbow.rotation.x = mix(-0.25, -0.85, classCheer);
      openElbow.rotation.x = mix(-0.35, -0.9, classCheer);
      pointer.scale.setScalar(Math.max(1 - classCheer, 0.001));
      teacherHead.rotation.y = mix(0.25, -0.08, classCheer);
      teacherHead.rotation.x = mix(0.06, -0.04, classCheer);
      teacherSpine.rotation.x = mix(0.06, -0.04, classCheer);

      if (!reduce) fan.rotation.y += fanLevel * fanLevel * delta * 6.5;

      frameCamera(progress);
      renderer.render(scene, camera);
      if (running && !reduce) frameId = window.requestAnimationFrame(draw);
    };

    const onScroll = () => {
      if (reduce || running) return;
      const bounds = host.getBoundingClientRect();
      const visible = bounds.bottom > 0 && bounds.top < window.innerHeight;
      if (!visible) return;
      shown = progressOf();
      last = performance.now();
      running = true;
      frameId = window.requestAnimationFrame(draw);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    draw();

    const visibility = new IntersectionObserver(([entry]) => {
      const next = Boolean(entry?.isIntersecting);
      if (next && !running) {
        shown = progressOf();
        last = performance.now();
        running = true;
        frameId = window.requestAnimationFrame(draw);
      }
      if (!next) running = false;
    });
    visibility.observe(host);

    return () => {
      running = false;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      visibility.disconnect();
      phoneMedia.removeEventListener("change", onPhone);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      textures.forEach((texture) => texture.dispose());
      renderer.dispose();
      if (renderer.domElement.parentElement === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="house-scroll" ref={scrollRef}>
      <div className="house-sticky">
        <div className="house-canvas" ref={hostRef} aria-hidden="true" />
        <p className="house-note">
          A model of one classroom, so you can see what current does to a room. The visit measures your roof before we promise a plant.
        </p>
      </div>
    </div>
  );
}
