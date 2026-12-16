"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function ramp(value: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function cellTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 160;
  const draw = canvas.getContext("2d");
  if (!draw) return null;
  draw.fillStyle = "#142033";
  draw.fillRect(0, 0, 256, 160);
  draw.strokeStyle = "#3d5678";
  draw.lineWidth = 4;
  for (let column = 1; column < 6; column += 1) {
    draw.beginPath();
    draw.moveTo(column * 42.6, 8);
    draw.lineTo(column * 42.6, 152);
    draw.stroke();
  }
  for (let row = 1; row < 4; row += 1) {
    draw.beginPath();
    draw.moveTo(8, row * 40);
    draw.lineTo(248, row * 40);
    draw.stroke();
  }
  draw.strokeStyle = "#d7e4f5";
  draw.globalAlpha = 0.5;
  draw.lineWidth = 2;
  draw.beginPath();
  draw.moveTo(16, 14);
  draw.lineTo(78, 14);
  draw.stroke();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function rayTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 256;
  const draw = canvas.getContext("2d");
  if (!draw) return null;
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
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function lessonTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 288;
  const draw = canvas.getContext("2d");
  if (!draw) return null;
  draw.fillStyle = "#e4edf1";
  draw.fillRect(0, 0, 512, 288);
  draw.fillStyle = "#d4b483";
  draw.beginPath();
  draw.arc(78, 78, 26, 0, Math.PI * 2);
  draw.fill();
  draw.strokeStyle = "#1a2420";
  draw.lineWidth = 5;
  draw.strokeRect(150, 96, 150, 86);
  draw.fillStyle = "#24344e";
  draw.fillRect(164, 108, 122, 28);
  draw.strokeRect(360, 96, 64, 96);
  draw.fillStyle = "#d4b483";
  draw.fillRect(370, 142, 44, 40);
  draw.strokeStyle = "#8a8178";
  draw.lineWidth = 3;
  draw.beginPath();
  draw.moveTo(300, 128);
  draw.lineTo(360, 128);
  draw.stroke();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function sunTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const draw = canvas.getContext("2d");
  if (!draw) return null;
  const glow = draw.createRadialGradient(64, 64, 8, 64, 64, 64);
  glow.addColorStop(0, "rgba(255, 244, 220, 1)");
  glow.addColorStop(0.35, "rgba(255, 214, 150, 0.85)");
  glow.addColorStop(1, "rgba(255, 196, 120, 0)");
  draw.fillStyle = glow;
  draw.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function HouseStory() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const scroll = scrollRef.current;
    if (!host || !scroll) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const geo = (value: THREE.BufferGeometry) => {
      geometries.push(value);
      return value;
    };
    const mat = <T extends THREE.Material>(value: T) => {
      materials.push(value);
      return value;
    };

    const plaster = mat(new THREE.MeshStandardMaterial({ color: 0xd4cfc3, roughness: 0.9 }));
    const parapetMat = mat(new THREE.MeshStandardMaterial({ color: 0xb7b1a4, roughness: 0.92 }));
    const floorMat = mat(
      new THREE.MeshStandardMaterial({ color: 0xe6dccb, roughness: 0.86, emissive: 0xffe2c4, emissiveIntensity: 0 }),
    );
    const brass = mat(new THREE.MeshStandardMaterial({ color: 0xd4b483, metalness: 0.6, roughness: 0.34 }));
    const doorMat = mat(new THREE.MeshStandardMaterial({ color: 0x3a342c, roughness: 0.8 }));
    const bladeMat = mat(new THREE.MeshStandardMaterial({ color: 0x2a2724, roughness: 0.45, metalness: 0.4 }));
    const batteryBody = mat(new THREE.MeshStandardMaterial({ color: 0x2a2826, roughness: 0.7, metalness: 0.2 }));
    const cells = cellTexture();
    const glass = mat(
      new THREE.MeshStandardMaterial({
        color: 0xe7eef8,
        map: cells ?? undefined,
        metalness: 0.2,
        roughness: 0.38,
        emissive: 0x8fb4de,
        emissiveIntensity: 0,
        side: THREE.DoubleSide,
      }),
    );
    const paneMat = mat(
      new THREE.MeshStandardMaterial({
        color: 0x9eb0c4,
        emissive: 0xffe2c4,
        emissiveIntensity: 0,
        roughness: 0.25,
        metalness: 0.15,
      }),
    );
    const bulbMat = mat(
      new THREE.MeshStandardMaterial({
        color: 0x4a4036,
        emissive: 0xffe2c4,
        emissiveIntensity: 0,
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

    const root = new THREE.Group();
    scene.add(root);

    const put = (w: number, h: number, d: number, x: number, y: number, z: number, material: THREE.Material) => {
      const mesh = new THREE.Mesh(geo(new THREE.BoxGeometry(w, h, d)), material);
      mesh.position.set(x, y, z);
      root.add(mesh);
      return mesh;
    };

    put(3.9, 0.16, 3.15, 0, 0.08, 0, parapetMat);
    put(3.5, 1.5, 0.1, 0, 0.91, -1.4, plaster);
    put(0.1, 1.5, 2.7, -1.75, 0.91, 0, plaster);
    put(0.1, 1.5, 2.7, 1.75, 0.91, 0, plaster);
    put(0.12, 1.5, 0.12, -1.68, 0.91, 1.32, plaster);
    put(0.12, 1.5, 0.12, 1.68, 0.91, 1.32, plaster);
    put(3.28, 0.08, 0.1, 0, 0.2, 1.32, plaster);
    put(3.28, 0.08, 2.48, 0, 0.18, -0.02, floorMat);
    put(0.04, 1.08, 0.58, 1.82, 0.7, 0.42, doorMat);
    put(0.06, 0.045, 0.09, 1.86, 0.72, 0.2, brass);
    put(0.035, 0.58, 0.74, 1.8, 1.02, -0.48, brass);
    put(0.045, 0.44, 0.56, 1.83, 1.02, -0.48, paneMat);

    put(3.95, 0.12, 3.2, 0, 1.74, 0, plaster);
    put(3.95, 0.24, 0.08, 0, 1.92, -1.56, parapetMat);
    put(3.95, 0.24, 0.08, 0, 1.92, 1.56, parapetMat);
    put(0.08, 0.24, 3.05, -1.96, 1.92, 0, parapetMat);
    put(0.08, 0.24, 3.05, 1.96, 1.92, 0, parapetMat);
    put(0.72, 0.42, 0.58, -1.2, 2.04, 0.82, parapetMat);

    const paneGeo = geo(new THREE.PlaneGeometry(1.16, 0.72));
    const longGeo = geo(new THREE.BoxGeometry(1.28, 0.045, 0.05));
    const shortGeo = geo(new THREE.BoxGeometry(0.05, 0.045, 0.78));
    const legGeo = geo(new THREE.BoxGeometry(0.04, 0.14, 0.04));
    const addModule = (x: number, z: number) => {
      const group = new THREE.Group();
      const pane = new THREE.Mesh(paneGeo, glass);
      pane.rotation.x = -Math.PI / 2;
      pane.position.y = 0.03;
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
      root.add(group);
    };
    for (let column = 0; column < 3; column += 1) {
      for (let row = 0; row < 2; row += 1) {
        addModule(-0.35 + column * 0.9, -0.48 + row * 0.72);
      }
    }

    put(0.42, 0.46, 0.26, -1.42, 0.45, 0.55, batteryBody);
    const charge = put(0.26, 0.3, 0.035, -1.42, 0.44, 0.7, chargeMat);
    put(0.03, 0.62, 0.03, -1.5, 1.2, 0.2, lineMat);

    const fan = new THREE.Group();
    fan.position.set(0.15, 1.5, 0.02);
    const hub = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.1, 0.1, 0.07, 20)), brass);
    fan.add(hub);
    const bladeGeo = geo(new THREE.BoxGeometry(0.58, 0.012, 0.09));
    for (let blade = 0; blade < 3; blade += 1) {
      const arm = new THREE.Group();
      arm.rotation.y = (blade / 3) * Math.PI * 2 + 0.4;
      const leaf = new THREE.Mesh(bladeGeo, bladeMat);
      leaf.position.x = 0.32;
      arm.add(leaf);
      fan.add(arm);
    }
    const canopy = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.08, 0.1, 0.04, 16)), brass);
    canopy.position.y = 0.08;
    fan.add(canopy);
    root.add(fan);
    put(0.025, 0.16, 0.025, 0.15, 1.6, 0.02, brass);

    const bulb = new THREE.Mesh(geo(new THREE.SphereGeometry(0.055, 24, 16)), bulbMat);
    bulb.position.set(0.15, 1.32, 0.02);
    root.add(bulb);

    const chalkMat = mat(new THREE.MeshStandardMaterial({ color: 0x1a2420, roughness: 0.84 }));
    const markMat = mat(new THREE.MeshStandardMaterial({ color: 0xf4ece3, roughness: 0.7 }));
    const lesson = lessonTexture();
    const smartMat = mat(
      new THREE.MeshBasicMaterial({
        map: lesson ?? undefined,
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    const clothA = mat(new THREE.MeshStandardMaterial({ color: 0x24302c, roughness: 0.8 }));
    const clothB = mat(new THREE.MeshStandardMaterial({ color: 0x3a342c, roughness: 0.8 }));
    const teacherCloth = mat(new THREE.MeshStandardMaterial({ color: 0x4a3b32, roughness: 0.75 }));
    const skin = mat(new THREE.MeshStandardMaterial({ color: 0xc4a574, roughness: 0.72 }));
    const hairMat = mat(new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.8 }));
    const deskMat = mat(new THREE.MeshStandardMaterial({ color: 0x6a5344, roughness: 0.78 }));

    const wallZ = -1.32;
    put(1.45, 0.78, 0.035, 0.28, 0.98, wallZ, chalkMat);
    put(1.55, 0.03, 0.03, 0.28, 1.38, wallZ + 0.01, brass);
    put(1.55, 0.03, 0.03, 0.28, 0.58, wallZ + 0.01, brass);
    put(0.03, 0.84, 0.03, -0.46, 0.98, wallZ + 0.01, brass);
    put(0.03, 0.84, 0.03, 1.02, 0.98, wallZ + 0.01, brass);
    put(0.72, 0.016, 0.01, 0.05, 1.16, wallZ + 0.03, markMat);
    put(0.5, 0.016, 0.01, 0.42, 1.02, wallZ + 0.03, markMat);
    put(0.36, 0.016, 0.01, 0.12, 0.88, wallZ + 0.03, markMat);
    put(0.22, 0.016, 0.01, 0.55, 0.76, wallZ + 0.03, markMat);
    put(3.3, 0.06, 0.02, 0, 0.26, -1.3, parapetMat);
    put(1.4, 0.74, 0.01, 0.28, 0.98, wallZ + 0.04, smartMat);

    const teacher = new THREE.Group();
    teacher.position.set(-0.98, 0.22, -0.72);
    const teacherLegGeo = geo(new THREE.BoxGeometry(0.055, 0.38, 0.065));
    const teacherLeftLeg = new THREE.Mesh(teacherLegGeo, teacherCloth);
    const teacherRightLeg = new THREE.Mesh(teacherLegGeo, teacherCloth);
    teacherLeftLeg.position.set(-0.04, 0.19, 0);
    teacherRightLeg.position.set(0.04, 0.19, 0);
    const teacherBody = new THREE.Mesh(geo(new THREE.BoxGeometry(0.16, 0.26, 0.09)), teacherCloth);
    teacherBody.position.y = 0.51;
    const teacherHead = new THREE.Mesh(geo(new THREE.SphereGeometry(0.05, 18, 14)), skin);
    teacherHead.position.y = 0.7;
    const teacherHair = new THREE.Mesh(geo(new THREE.SphereGeometry(0.052, 16, 12)), hairMat);
    teacherHair.position.set(0, 0.73, -0.008);
    teacherHair.scale.set(1, 0.42, 1);
    const teacherArm = new THREE.Group();
    teacherArm.position.set(0.1, 0.58, 0.02);
    const teacherHand = new THREE.Mesh(geo(new THREE.BoxGeometry(0.03, 0.18, 0.03)), teacherCloth);
    teacherHand.position.y = -0.09;
    const pointer = new THREE.Mesh(geo(new THREE.BoxGeometry(0.012, 0.012, 0.2)), brass);
    pointer.position.set(0, -0.18, 0.06);
    teacherArm.add(teacherHand, pointer);
    teacherArm.rotation.x = 0.55;
    const teacherOther = new THREE.Mesh(geo(new THREE.BoxGeometry(0.03, 0.18, 0.03)), teacherCloth);
    teacherOther.position.set(-0.1, 0.48, 0.01);
    teacher.add(teacherLeftLeg, teacherRightLeg, teacherBody, teacherHead, teacherHair, teacherArm, teacherOther);
    root.add(teacher);

    const thighGeo = geo(new THREE.BoxGeometry(0.055, 0.04, 0.14));
    const shinGeo = geo(new THREE.BoxGeometry(0.04, 0.24, 0.04));
    const torsoGeo = geo(new THREE.BoxGeometry(0.13, 0.18, 0.08));
    const headGeo = geo(new THREE.SphereGeometry(0.048, 18, 14));
    const hairGeo = geo(new THREE.SphereGeometry(0.05, 14, 10));
    const armGeo = geo(new THREE.BoxGeometry(0.03, 0.14, 0.03));
    const pupils: { group: THREE.Group; left: THREE.Group; right: THREE.Group; base: number }[] = [];
    const seats = [
      [-0.08, 0.02],
      [0.52, 0.02],
      [-0.08, 0.52],
      [0.52, 0.52],
    ] as const;
    const floorY = 0.22;
    seats.forEach(([x, z], index) => {
      const cloth = index % 2 === 0 ? clothA : clothB;
      const seatY = floorY + 0.24;
      const deskTop = floorY + 0.3;
      (
        [
          [-0.08, -0.08],
          [0.08, -0.08],
          [-0.08, 0.08],
          [0.08, 0.08],
        ] as const
      ).forEach(([lx, lz]) => {
        put(0.022, 0.24, 0.022, x + lx, floorY + 0.12, z + lz, deskMat);
      });
      put(0.22, 0.028, 0.2, x, seatY, z, deskMat);
      put(0.22, 0.2, 0.022, x, seatY + 0.11, z + 0.09, deskMat);

      const deskZ = z - 0.3;
      (
        [
          [-0.12, -0.07],
          [0.12, -0.07],
          [-0.12, 0.07],
          [0.12, 0.07],
        ] as const
      ).forEach(([lx, lz]) => {
        put(0.02, deskTop - floorY, 0.02, x + lx, floorY + (deskTop - floorY) / 2, deskZ + lz, deskMat);
      });
      put(0.34, 0.024, 0.22, x, deskTop, deskZ, deskMat);
      put(0.09, 0.008, 0.12, x - 0.05, deskTop + 0.016, deskZ, markMat);

      const group = new THREE.Group();
      const torso = new THREE.Mesh(torsoGeo, cloth);
      torso.position.set(0, seatY + 0.13, -0.01);
      const head = new THREE.Mesh(headGeo, skin);
      head.position.set(0, seatY + 0.27, -0.01);
      const hair = new THREE.Mesh(hairGeo, hairMat);
      hair.position.set(0, seatY + 0.3, -0.016);
      hair.scale.set(1, 0.4, 1);
      const leftThigh = new THREE.Mesh(thighGeo, cloth);
      const rightThigh = new THREE.Mesh(thighGeo, cloth);
      leftThigh.position.set(-0.04, seatY + 0.02, -0.07);
      rightThigh.position.set(0.04, seatY + 0.02, -0.07);
      const leftShin = new THREE.Mesh(shinGeo, cloth);
      const rightShin = new THREE.Mesh(shinGeo, cloth);
      leftShin.position.set(-0.04, floorY + 0.12, -0.14);
      rightShin.position.set(0.04, floorY + 0.12, -0.14);
      const left = new THREE.Group();
      const right = new THREE.Group();
      left.position.set(-0.075, seatY + 0.18, -0.01);
      right.position.set(0.075, seatY + 0.18, -0.01);
      const leftArm = new THREE.Mesh(armGeo, cloth);
      const rightArm = new THREE.Mesh(armGeo, cloth);
      leftArm.position.y = -0.08;
      rightArm.position.y = -0.08;
      left.add(leftArm);
      right.add(rightArm);
      left.rotation.x = 1.05;
      right.rotation.x = 1.05;
      group.add(torso, head, hair, leftThigh, rightThigh, leftShin, rightShin, left, right);
      group.position.set(x, 0, z);
      root.add(group);
      pupils.push({ group, left, right, base: 0 });
    });

    const shadow = new THREE.Mesh(
      geo(new THREE.CircleGeometry(2.8, 48)),
      mat(new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28 })),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.02;
    scene.add(shadow);

    const rays = new THREE.Group();
    const rayMap = rayTexture();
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

    const sunMap = sunTexture();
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

    scene.add(new THREE.AmbientLight(0xf4ece3, 0.42));
    const daylight = new THREE.DirectionalLight(0xffe2c4, 2.1);
    daylight.position.copy(sunPos);
    scene.add(daylight);
    const fill = new THREE.DirectionalLight(0x9eb4d6, 0.4);
    fill.position.set(3, 2, 4);
    scene.add(fill);
    const roomLight = new THREE.PointLight(0xffe2c4, 0, 7, 2);
    roomLight.position.set(0.2, 1.25, -0.1);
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
    const lookFar = new THREE.Vector3(0.1, 1.02, -0.05);
    const lookMid = new THREE.Vector3(0.16, 1.02, -0.28);
    const lookNear = new THREE.Vector3(0.18, 0.86, -1.05);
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

    const frameCamera = (progress: number) => {
      const aspect = camera.aspect || 1;
      const phone = aspect < 0.9;
      const enter = ramp(progress, 0.08, 0.78);
      outside.set(phone ? 6.6 : 6.1, 4.15, phone ? 9.0 : 8.2);
      inside.set(0.12, 1.2, phone ? 2.05 : 1.72);
      approach.copy(outside).lerp(inside, 0.42);
      approach.y = phone ? 1.85 : 1.72;
      along(outside, approach, inside, enter, camPos);
      along(lookFar, lookMid, lookNear, enter, look);
      camera.position.copy(camPos);
      camera.lookAt(look);
      camera.fov = 33 + enter * (phone ? 5 : 2);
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
      const lightLevel = ramp(progress, 0.28, 0.62);
      const fanLevel = ramp(progress, 0.4, 0.74);
      const boardLevel = ramp(progress, 0.56, 0.86);
      const jump = ramp(progress, 0.72, 0.98);

      rayMat.opacity = sunLevel * 0.95;
      glass.emissiveIntensity = sunLevel * 0.35;
      charge.scale.y = 0.04 + chargeLevel * 0.96;
      charge.position.y = 0.28 + (0.3 * charge.scale.y) / 2;
      chargeMat.emissiveIntensity = 0.15 + chargeLevel * 1.1;
      lineMat.emissiveIntensity = chargeLevel * (reduce ? 0.8 : 0.7 + Math.sin(time * 1.3) * 0.1);
      floorMat.emissiveIntensity = lightLevel * 0.22;
      paneMat.emissiveIntensity = lightLevel * 0.9;
      bulbMat.emissiveIntensity = lightLevel * 1.4;
      roomLight.intensity = lightLevel * 7;
      smartMat.opacity = boardLevel;
      pupils.forEach((pupil) => {
        pupil.group.position.y = pupil.base + jump * 0.16;
        pupil.left.rotation.x = 1.05 - jump * 2.4;
        pupil.right.rotation.x = 1.05 - jump * 2.4;
      });
      teacherArm.rotation.x = 0.55 - boardLevel * 0.95;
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
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      cells?.dispose();
      rayMap?.dispose();
      sunMap?.dispose();
      lesson?.dispose();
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
