export class QpsMonitor {
  private readonly intervalMs = 100; // 时间片宽度：100ms
  private readonly slotCount = 10;   // 1秒 / 100ms = 10个槽
  private slots: number[] = new Array(this.slotCount).fill(0);
  private lastTimestamp: number = 0;
  private currentIndex: number = 0;

  addRequest(): void {
    const now = Date.now();

    // 计算当前时间属于哪个槽
    const elapsed = now - this.lastTimestamp;

    if (elapsed >= this.intervalMs) {
      // 跨过了多少个槽
      const slotsPassed = Math.floor(elapsed / this.intervalMs);

      // 清空经过的槽
      for (let i = 1; i <= Math.min(slotsPassed, this.slotCount); i++) {
        const idx = (this.currentIndex + i) % this.slotCount;
        this.slots[idx] = 0;
      }

      // 更新当前槽索引和时间
      this.currentIndex = (this.currentIndex + slotsPassed) % this.slotCount;
      this.lastTimestamp = now - (elapsed % this.intervalMs);
    }

    // 当前时间槽计数+1
    this.slots[this.currentIndex]++;
  }

  getQps(): number {
    // QPS即1秒内所有槽计数总和
    return this.slots.reduce((a, b) => a + b, 0);
  }
}
