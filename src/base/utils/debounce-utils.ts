
/**
 * 用于防抖处理, 防止短时间内多次执行相同任务
 */
export class RequestDebouncer {
  private timers: Map<string, NodeJS.Timeout> = new Map();

  debounce(key: string, taskFn: () => void, wait: number = 100) {
    // 如果已经有定时器，先清除
    if (this.timers.has(key)) {
      clearTimeout(this.timers.get(key)!);
    }
    // 设置新定时器
    const timer = setTimeout(() => {
      taskFn();
      this.timers.delete(key);
    }, wait);
    this.timers.set(key, timer);
  }
}
