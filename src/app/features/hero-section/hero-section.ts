
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild
} from '@angular/core';

import { RouterLink } from '@angular/router';

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  orange: boolean;
  createdAt: number;
}

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss'
})
export class HeroSection implements AfterViewInit, OnDestroy {

  @ViewChild('networkCanvas')
  networkCanvas!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;

  private nodes: NetworkNode[] = [];

  private animationFrame = 0;

  private resizeObserver?: ResizeObserver;

  private width = 0;
  private height = 0;

  private lastFrame = 0;

  private destroyed = false;

  private readonly DESKTOP_NODES = 48;
  private readonly MOBILE_NODES = 25;

  private readonly MAX_NODES = 110;

  private readonly CLICK_NODE_LIFETIME = 60000;

  private readonly CONNECTION_DISTANCE = 190;

  // Independent movement speeds
  private readonly NORMAL_SPEED = 1.35;
  private readonly CLICK_SPEED = 2.6;

  // Minimum distance is only a soft collision preference.
  // Dots are never attached to each other.
  private readonly SOFT_DISTANCE = 24;

  private readonly PADDING = 12;

  private readonly REDUCED_MOTION = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  ngAfterViewInit(): void {

    const canvas = this.networkCanvas.nativeElement;

    const context = canvas.getContext('2d');

    if (!context) return;

    this.ctx = context;

    this.resizeObserver = new ResizeObserver(() => {
      this.resizeCanvas();
    });

    if (canvas.parentElement) {
      this.resizeObserver.observe(canvas.parentElement);
    }

    this.resizeCanvas();

    this.createInitialNodes();

    this.drawNetwork();

    if (!this.REDUCED_MOTION.matches) {
      this.animationFrame = requestAnimationFrame(this.animate);
    }

  }

  // =====================================
  // INITIAL NODES
  // =====================================

  private createInitialNodes(): void {

    const count = this.width < 768
      ? this.MOBILE_NODES
      : this.DESKTOP_NODES;

    let attempts = 0;

    while (
      this.nodes.length < count &&
      attempts < count * 300
    ) {

      attempts++;

      const x = this.randomX();
      const y = this.randomY();

      if (!this.hasNearbyNode(x, y, 35)) {

        this.nodes.push(
          this.createNode(x, y, false)
        );

      }

    }

  }

  private createNode(
    x: number,
    y: number,
    orange: boolean
  ): NetworkNode {

    const angle = Math.random() * Math.PI * 2;

    const speed = orange
      ? this.CLICK_SPEED * (0.75 + Math.random() * 0.5)
      : this.NORMAL_SPEED * (0.7 + Math.random() * 0.5);

    return {

      x,
      y,

      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,

      radius: orange
        ? 3.2 + Math.random() * 1.2
        : 1.8 + Math.random() * 1.5,

      orange,

      createdAt: orange ? performance.now() : 0

    };

  }

  private randomX(): number {

    return this.PADDING +
      Math.random() * Math.max(
        1,
        this.width - this.PADDING * 2
      );

  }

  private randomY(): number {

    return this.PADDING +
      Math.random() * Math.max(
        1,
        this.height - this.PADDING * 2
      );

  }

  private hasNearbyNode(
    x: number,
    y: number,
    distance: number
  ): boolean {

    return this.nodes.some(node => {

      const dx = node.x - x;
      const dy = node.y - y;

      return dx * dx + dy * dy < distance * distance;

    });

  }

  // =====================================
  // CANVAS RESIZE
  // =====================================

  private resizeCanvas(): void {

    const canvas = this.networkCanvas.nativeElement;

    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    const oldWidth = this.width;
    const oldHeight = this.height;

    this.width = rect.width;
    this.height = rect.height;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(this.width * dpr);
    canvas.height = Math.round(this.height * dpr);

    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (oldWidth > 0 && oldHeight > 0) {

      this.nodes.forEach(node => {

        node.x = Math.min(
          this.width - this.PADDING,
          Math.max(
            this.PADDING,
            (node.x / oldWidth) * this.width
          )
        );

        node.y = Math.min(
          this.height - this.PADDING,
          Math.max(
            this.PADDING,
            (node.y / oldHeight) * this.height
          )
        );

      });

    }

    if (!this.nodes.length) {
      this.createInitialNodes();
    }

    this.drawNetwork();

  }

  // =====================================
  // HERO CLICK
  // =====================================

  onHeroClick(event: MouseEvent): void {

    const target = event.target as HTMLElement;

    if (
      target.closest(
        'a, button, input, textarea, select, [data-no-node]'
      )
    ) {
      return;
    }

    const rect = this.networkCanvas.nativeElement.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (
      x < 0 ||
      y < 0 ||
      x > this.width ||
      y > this.height
    ) {
      return;
    }

    const now = performance.now();

    this.removeExpiredNodes(now);

    // Prevent unlimited dots.
    if (this.nodes.length >= this.MAX_NODES) {

      const oldestIndex = this.nodes.findIndex(
        node => node.orange
      );

      if (oldestIndex !== -1) {
        this.nodes.splice(oldestIndex, 1);
      } else {
        return;
      }

    }

    // Spawn independent orange dot.
    this.nodes.push(
      this.createNode(x, y, true)
    );

    this.drawNetwork();

  }

  // =====================================
  // REMOVE EXPIRED ORANGE DOTS
  // =====================================

  private removeExpiredNodes(now: number): void {

    this.nodes = this.nodes.filter(node => {

      if (!node.orange) return true;

      return now - node.createdAt < this.CLICK_NODE_LIFETIME;

    });

  }

  // =====================================
  // ANIMATION LOOP
  // =====================================

  private animate = (time: number): void => {

    if (this.destroyed) return;

    if (!this.lastFrame) {
      this.lastFrame = time;
    }

    const delta = Math.min(
      (time - this.lastFrame) / 16.67,
      2
    );

    this.lastFrame = time;

    this.removeExpiredNodes(time);

    this.maintainBaseNodes();

    this.updateNodes(delta);

    this.drawNetwork();

    this.animationFrame = requestAnimationFrame(this.animate);

  };

  // =====================================
  // MAINTAIN NORMAL DOT COUNT
  // =====================================

  private maintainBaseNodes(): void {

    const baseCount = this.width < 768
      ? this.MOBILE_NODES
      : this.DESKTOP_NODES;

    const normalCount = this.nodes.filter(
      node => !node.orange
    ).length;

    if (normalCount >= baseCount) return;

    let attempts = 0;

    while (
      this.nodes.filter(node => !node.orange).length < baseCount &&
      this.nodes.length < this.MAX_NODES &&
      attempts < 30
    ) {

      attempts++;

      const x = this.randomX();
      const y = this.randomY();

      if (!this.hasNearbyNode(x, y, 30)) {

        this.nodes.push(
          this.createNode(x, y, false)
        );

      }

    }

  }

  // =====================================
  // INDEPENDENT DOT MOVEMENT
  // =====================================

  private updateNodes(delta: number): void {

    const count = this.nodes.length;

    // No node receives velocity or movement from another node.
    // Separation is a small position-only adjustment.

    const pushX = new Float32Array(count);
    const pushY = new Float32Array(count);

    // Calculate soft separation.
    // This is NOT a grabbing or attraction system.

    for (let i = 0; i < count; i++) {

      const a = this.nodes[i];

      for (let j = i + 1; j < count; j++) {

        const b = this.nodes[j];

        const dx = b.x - a.x;
        const dy = b.y - a.y;

        const distanceSquared = dx * dx + dy * dy;

        if (
          distanceSquared === 0 ||
          distanceSquared >= this.SOFT_DISTANCE * this.SOFT_DISTANCE
        ) {
          continue;
        }

        const distance = Math.sqrt(distanceSquared);

        const nx = dx / distance;
        const ny = dy / distance;

        const overlap = this.SOFT_DISTANCE - distance;

        // Very light visual separation.
        const force = overlap * 0.012;

        pushX[i] -= nx * force;
        pushY[i] -= ny * force;

        pushX[j] += nx * force;
        pushY[j] += ny * force;

      }

    }

    // Move each dot independently.

    for (let i = 0; i < count; i++) {

      const node = this.nodes[i];

      // Small independent random direction changes.
      if (Math.random() < 0.025 * delta) {

        const angle = Math.random() * Math.PI * 2;

        const randomForce = node.orange
          ? 0.22
          : 0.14;

        node.vx += Math.cos(angle) * randomForce;
        node.vy += Math.sin(angle) * randomForce;

      }

      // Independent drifting.
      node.vx += (Math.random() - 0.5) * 0.018 * delta;
      node.vy += (Math.random() - 0.5) * 0.018 * delta;

      // Apply only a tiny separation correction.
      // Never add another node's velocity.

      node.x += pushX[i];
      node.y += pushY[i];

      // Keep a consistent minimum movement speed.

      const minSpeed = node.orange ? 1.5 : 0.75;

      const maxSpeed = node.orange
        ? this.CLICK_SPEED * 1.5
        : this.NORMAL_SPEED * 1.5;

      let speed = Math.sqrt(
        node.vx * node.vx +
        node.vy * node.vy
      );

      if (speed < minSpeed) {

        const angle = speed > 0.001
          ? Math.atan2(node.vy, node.vx)
          : Math.random() * Math.PI * 2;

        node.vx = Math.cos(angle) * minSpeed;
        node.vy = Math.sin(angle) * minSpeed;

      }

      speed = Math.sqrt(
        node.vx * node.vx +
        node.vy * node.vy
      );

      if (speed > maxSpeed) {

        node.vx = (node.vx / speed) * maxSpeed;
        node.vy = (node.vy / speed) * maxSpeed;

      }

      // Actual movement.

      node.x += node.vx * delta;
      node.y += node.vy * delta;

      // Horizontal boundary bounce.

      if (node.x < this.PADDING) {

        node.x = this.PADDING;
        node.vx = Math.abs(node.vx);

      }

      if (node.x > this.width - this.PADDING) {

        node.x = this.width - this.PADDING;
        node.vx = -Math.abs(node.vx);

      }

      // Vertical boundary bounce.

      if (node.y < this.PADDING) {

        node.y = this.PADDING;
        node.vy = Math.abs(node.vy);

      }

      if (node.y > this.height - this.PADDING) {

        node.y = this.height - this.PADDING;
        node.vy = -Math.abs(node.vy);

      }

    }

  }

  // =====================================
  // DRAW NETWORK
  // =====================================

  private drawNetwork(): void {

    if (!this.ctx || !this.width || !this.height) {
      return;
    }

    const ctx = this.ctx;

    ctx.clearRect(0, 0, this.width, this.height);

    const count = this.nodes.length;

    if (count < 2) return;

    const edges = new Set<string>();

    // =====================================
    // MINIMUM SPANNING TREE
    // =====================================

    const connected = new Array<boolean>(count).fill(false);

    const minDistance = new Array<number>(count).fill(Infinity);

    const parent = new Array<number>(count).fill(-1);

    connected[0] = true;

    for (let j = 1; j < count; j++) {

      const dx = this.nodes[0].x - this.nodes[j].x;
      const dy = this.nodes[0].y - this.nodes[j].y;

      minDistance[j] = Math.sqrt(dx * dx + dy * dy);

      parent[j] = 0;

    }

    for (let step = 1; step < count; step++) {

      let closestIndex = -1;
      let closestDistance = Infinity;

      for (let i = 0; i < count; i++) {

        if (
          !connected[i] &&
          minDistance[i] < closestDistance
        ) {

          closestDistance = minDistance[i];
          closestIndex = i;

        }

      }

      if (closestIndex === -1) break;

      connected[closestIndex] = true;

      this.addEdge(
        edges,
        parent[closestIndex],
        closestIndex
      );

      const current = this.nodes[closestIndex];

      for (let j = 0; j < count; j++) {

        if (connected[j]) continue;

        const other = this.nodes[j];

        const dx = current.x - other.x;
        const dy = current.y - other.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < minDistance[j]) {

          minDistance[j] = distance;
          parent[j] = closestIndex;

        }

      }

    }

    // =====================================
    // EXTRA NEAREST CONNECTIONS
    // =====================================

    for (let i = 0; i < count; i++) {

      const node = this.nodes[i];

      const nearest: {
        index: number;
        distance: number;
      }[] = [];

      for (let j = 0; j < count; j++) {

        if (i === j) continue;

        const other = this.nodes[j];

        const dx = node.x - other.x;
        const dy = node.y - other.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance <= this.CONNECTION_DISTANCE) {

          nearest.push({
            index: j,
            distance
          });

        }

      }

      nearest.sort((a, b) => a.distance - b.distance);

      nearest.slice(0, 2).forEach(item => {

        this.addEdge(edges, i, item.index);

      });

    }

    // =====================================
    // DRAW LINES
    // =====================================

    edges.forEach(edge => {

      const [aIndex, bIndex] = edge.split('-').map(Number);

      const a = this.nodes[aIndex];
      const b = this.nodes[bIndex];

      const dx = a.x - b.x;
      const dy = a.y - b.y;

      const distance = Math.sqrt(dx * dx + dy * dy);

      const opacity = Math.max(
        0.025,
        0.19 * (1 - distance / 600)
      );

      ctx.beginPath();

      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);

      ctx.strokeStyle =
        a.orange || b.orange
          ? `rgba(244, 119, 33, ${opacity})`
          : `rgba(16, 35, 63, ${opacity})`;

      ctx.lineWidth = 0.9;

      ctx.stroke();

    });

    // =====================================
    // DRAW DOTS
    // =====================================

    this.nodes.forEach(node => {

      if (node.orange) {

        ctx.beginPath();

        ctx.arc(
          node.x,
          node.y,
          node.radius * 3.5,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = 'rgba(244, 119, 33, 0.12)';

        ctx.fill();

      }

      ctx.beginPath();

      ctx.arc(
        node.x,
        node.y,
        node.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = node.orange
        ? '#F47721'
        : '#10233F';

      ctx.fill();

    });

  }

  // =====================================
  // UNIQUE CONNECTION
  // =====================================

  private addEdge(
    edges: Set<string>,
    a: number,
    b: number
  ): void {

    if (a < 0 || b < 0 || a === b) return;

    const key =
      `${Math.min(a, b)}-${Math.max(a, b)}`;

    edges.add(key);

  }

  // =====================================
  // CLEANUP
  // =====================================

  ngOnDestroy(): void {

    this.destroyed = true;

    cancelAnimationFrame(this.animationFrame);

    this.resizeObserver?.disconnect();

    this.nodes = [];

  }

}
