// Moves the reader through the story one stop at a time. Nothing moves by itself, and one gesture is never more than one stop.
const SMOOTH = 0.58; // seconds: how softly the book follows
const SWIPE = 36; const LIFT = 0.3; // px that count as a swipe; how far the page lifts under a finger
const BUSY = 0.6; // while the book is still further than this from its stop, another gesture is ignored
const WHEEL_REST = 160;

export class Journey {
  constructor(view, { last, start = 0, onMove = () => {} }) {
    Object.assign(this, { view, last, onMove, target: start, position: start, speed: 0, lift: 0 });
    this.listen();
  }
  goTo(n) { this.target = Math.min(this.last, Math.max(0, n)); this.onMove(this.target); }
  /** by: 1 forward, -1 back. */
  step(by) { if (Math.abs(this.target - this.position) < BUSY) this.goTo(this.target + by); }

  listen() {
    const { view } = this; let from = null; let wheelAt = 0;
    const travel = (e) => { // up is forward; sideways follows the way the book is read
      const x = (e.clientX - from.x) * (document.documentElement.dir === 'rtl' ? 1 : -1); const y = from.y - e.clientY;
      return Math.abs(x) > Math.abs(y) ? x : y;
    };
    view.addEventListener('pointerdown', (e) => { if (e.isPrimary && !e.button && !e.target.closest('button, a')) from = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
    view.addEventListener('pointermove', (e) => { if (from?.id === e.pointerId) this.lift = LIFT * Math.max(-1, Math.min(1, travel(e) / (view.clientHeight * 0.5))); });
    view.addEventListener('pointerup', (e) => {
      if (from?.id !== e.pointerId) return;
      const d = travel(e); from = null; this.lift = 0;
      if (Math.abs(d) < 10) this.step(1); else if (Math.abs(d) >= SWIPE) this.step(Math.sign(d));
    });
    view.addEventListener('pointercancel', () => { from = null; this.lift = 0; });
    view.addEventListener('wheel', (e) => { // a trackpad keeps sending events after one push: wait for silence
      e.preventDefault(); const fresh = e.timeStamp - wheelAt > WHEEL_REST; wheelAt = e.timeStamp;
      if (fresh && e.deltaY) this.step(Math.sign(e.deltaY));
    }, { passive: false });
    this.keys = (e) => {
      if (e.target.closest?.('input, select, textarea, dialog') || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === ' ' && e.target.closest?.('button, a')) return;
      const by = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 }[e.key];
      if (by) { e.preventDefault(); this.step(by); }
    };
    addEventListener('keydown', this.keys);
  }
  /** Advances by dt seconds and returns where the book is now. */
  tick(dt) {
    const goal = Math.min(this.last, Math.max(0, this.target + this.lift)); const w = 2 / SMOOTH; const k = Math.exp(-w * dt);
    const gap = this.position - goal; const push = (this.speed + w * gap) * dt;
    this.speed = (this.speed - w * push) * k; this.position = goal + (gap + push) * k;
    if (Math.abs(this.position - goal) < 0.0005 && Math.abs(this.speed) < 0.001) { this.position = goal; this.speed = 0; }
    return this.position;
  }
  dispose() { removeEventListener('keydown', this.keys); }
}
