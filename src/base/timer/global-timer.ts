import { logger } from "@/base/utils/logger-utils";

type ScheduledTask = {
  id: number;
  deadline: number;
  repeat?: number; // 如果是周期任务，则表示周期时长
  callback: () => void;
};
/**
 * 全局定时器，只处理一次定时任务，避免回调函数忘记清理
 */
class Scheduler {
  private tasks: ScheduledTask[] = [];
  private intervalId: NodeJS.Timeout;
  private nextId = 1;  // 任务自增id

  constructor(private tickInterval = 107) {
    this.intervalId = setInterval(() => this.tick(), this.tickInterval);
  }

  setTimeout(callback: () => void, delayMs: number) {
    const id = this.nextId++;
    const deadline = Date.now() + delayMs;
    this.tasks.push({ id, deadline, callback });
    return id
  }

  /**
   * 添加周期性定时任务
   */
  setInterval(callback: () => void, intervalMs: number) {
    const id = this.nextId++;
    const deadline = Date.now() + intervalMs;
    this.tasks.push({ id, deadline, callback, repeat: intervalMs });
    return id;
  }

  private tick() {
    const now = Date.now();
    const remaining: ScheduledTask[] = [];
    for (const task of this.tasks) {
      if (task.deadline <= now) {
        try {
          task.callback();
        } catch (err) {
          logger.error('Scheduler callback error:', err);
        }
        if (task.repeat) {
          // 如果是周期任务，重新安排下次执行时间
          task.deadline = task.deadline + task.repeat;
          remaining.push(task);
        }
      } else {
        remaining.push(task);
      }
    }
    this.tasks = remaining;
  }

  clearTimeout(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  stop() {
    clearInterval(this.intervalId);
    this.tasks = [];
  }
}

export const globalScheduler = new Scheduler();
