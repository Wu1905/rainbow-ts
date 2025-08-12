export class AppError extends Error {
  public code?: string | number;
  public details?: Record<string, any>;

  constructor(message: string, options?: {
    code?: string | number;
    details?: Record<string, any>;
    cause?: Error;
  }) {
    super(message);
    // 设置错误名称
    this.name = 'AppError';
    // 附加字段
    if (options?.code) {
      this.code = options.code;
    }
    if (options?.details) {
      this.details = options.details;
    }
    // 支持链式错误（Node.js v16+）
    if (options?.cause) {
      (this as any).cause = options.cause;
    }
    // 保留堆栈
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError);
    }
  }
}
