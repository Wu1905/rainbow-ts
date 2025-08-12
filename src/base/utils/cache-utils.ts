import { globalScheduler } from "@/base/timer/global-timer"


export class ShallowCachMap<T> {
  timeout: number
  listenerMap: Map<string, ((key: string, value: any) => void)[]>
  clientInfo: Map<string, {
    value: T,
    expireTime: number
  }> = new Map()
  closeFlag: boolean = false
  /**
   * 
   * @param timeout 过期时间
   * @param checktime 检查的间隔时间
   */
  constructor(timeout: number = 360, checktime: number = 60) {
    // 定时清理过期数据
    this.timeout = timeout
    this.listenerMap = new Map()
    let me = this
    function checkTime() {
      if (me.closeFlag) return
      for (const key of me.clientInfo.keys()) {
        const info = me.clientInfo.get(key)
        if (info && Date.now() > info.expireTime) {
          me.delete(key, info.value)
        }
      }
      globalScheduler.setTimeout(checkTime, checktime * 1000)
    }
    checkTime()
  }


  get(key: string): T | undefined {
    let ret = this.clientInfo.get(key)
    let expireTime = ret?.expireTime
    if (!ret || expireTime === undefined) {
      return undefined
    }
    if (Date.now() > expireTime) {
      this.delete(key, ret?.value)
      return undefined
    }
    // 更新过期时间
    this.set(key, ret.value)
    return ret.value
  }
  set(key: string, value: T, timeout?: number): this {
    this.clientInfo.set(key, {
      value: value,
      expireTime: Date.now() + (typeof (timeout) === "number" ? timeout : this.timeout) * 1000
    })
    return this
  }
  delete(key: string, value?: any, callListener: boolean = true): this {
    if (value === undefined) {
      const info = this.clientInfo.get(key);
      if (info) value = info.value;
    }
    if (callListener) {
      const listeners = this.listenerMap.get(key)
      if (listeners) {
        for (let listener of listeners) {
          listener(key, value)
        }
      }
    }
    this.clientInfo.delete(key)
    return this
  }
  expireKey(key: string, timeout?: number): this {
    const value = this.get(key)
    if (value !== undefined) {
      this.set(key, value, timeout || this.timeout)
    }
    return this
  }

  keys() {
    return this.clientInfo.keys()
  }

  subscribeDel(key: string, callback: (key: string, value: any) => void) {
    const listeners = this.listenerMap.get(key)
    if (listeners) {
      listeners.push(callback)
    } else {
      this.listenerMap.set(key, [callback])
    }
  }

  unsubscribeDel(key: string, callback: (key: string, value: any) => void) {
    const listeners = this.listenerMap.get(key)
    if (!listeners) return
    this.listenerMap.set(key, listeners.filter(fn => fn !== callback))
  }

  clear() {
    this.clientInfo.clear()
    this.listenerMap.clear()
  }

  close() {
    this.clear()
    this.closeFlag = true
  }
}