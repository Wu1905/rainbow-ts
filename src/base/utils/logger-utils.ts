import fs from 'fs';
import path from 'path';
import pino from 'pino';
import zlib from 'zlib';

const logPath = process.env.LOG_PATH || path.resolve(__dirname, '..', '..', '..', 'logs', 'app.log');
const logDir = path.dirname(logPath);
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const serverName = process.env.SERVER_NAME || 'rainbow-ts';

const config = {
  compress: process.env.LOG_COMPRESS !== 'false',
  compressLevel: parseInt(process.env.LOG_COMPRESS_LEVEL || '6'),
  retentionDays: parseInt(process.env.LOG_RETENTION_DAYS || '30'),
  level: process.env.LOG_LEVEL || 'info',
};

function getLogFileName(basePath: string, dateStr: string) {
  const dir = path.dirname(basePath);
  const ext = path.extname(basePath);
  const base = path.basename(basePath, ext);
  return path.join(dir, `${base}${ext}.${dateStr}`);
}

class DailyLogger {
  private logger: pino.Logger;
  private stream: fs.WriteStream;
  private currentDateStr: string;
  private baseLogPath: string;
  private rotateTimer: NodeJS.Timeout;
  private rotating = false;
  private compress: boolean;
  private compressLevel: number;
  private retentionDays: number;

  constructor(baseLogPath: string = logPath) {
    this.baseLogPath = baseLogPath;
    this.currentDateStr = this.getDateStr();
    this.compress = config.compress;
    this.compressLevel = config.compressLevel;
    this.retentionDays = config.retentionDays;

    this.stream = this.createWriteStream();
    this.logger = this.createLogger(this.stream);

    this.rotateTimer = setInterval(() => this.checkRotate(), 60 * 60 * 1000);

    process.on('SIGINT', () => this.cleanupAndExit());
    process.on('SIGTERM', () => this.cleanupAndExit());
  }

  private getDateStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  private createWriteStream(): fs.WriteStream {
    const stream = fs.createWriteStream(getLogFileName(this.baseLogPath, this.currentDateStr), { flags: 'a', encoding: 'utf8' });
    stream.on('error', (err) => console.error('日志写入流发生错误:', err));
    return stream;
  }

  private createLogger(stream: fs.WriteStream): pino.Logger {
    return pino({
      base: { module: serverName },
      timestamp: () => {
        const now = new Date(Date.now() + 8 * 60 * 60 * 1000); // UTC+8 修正
        const iso = now.toISOString().replace('T', ' ').replace('Z', '');
        return `,"time":"${iso}+8"`;
      },
      level: config.level,
      formatters: {
        level: (label) => {
          return { level: label };
        },
      },
    }, stream);
  }

  private async checkRotate() {
    const nowStr = this.getDateStr();
    if (nowStr !== this.currentDateStr && !this.rotating) {
      this.rotating = true;
      try {
        await this.rotateLog();
      } catch (err) {
        console.error('日志切割出错', err);
      } finally {
        this.rotating = false;
      }
    }

    this.cleanupOldLogs().catch((err) => {
      console.error("清理旧日志失败", err);
    });
  }

  private async rotateLog() {
    const oldLogFile = getLogFileName(this.baseLogPath, this.currentDateStr);
    await new Promise<void>((resolve, reject) => {
      this.stream.end((err) => (err ? reject(err) : resolve()));
    });

    if (this.compress) {
      const tempFile = oldLogFile + '.tmp.gz';
      const finalFile = oldLogFile + '.gz';
      try {
        await this.gzipFile(oldLogFile, tempFile);
        await fs.promises.rename(tempFile, finalFile);
        await fs.promises.unlink(oldLogFile);
      } catch (err) {
        console.error(`压缩或重命名 ${oldLogFile} 失败`, err);
      }
    }

    this.currentDateStr = this.getDateStr();
    this.stream = this.createWriteStream();
    this.logger = this.createLogger(this.stream);
  }

  private async gzipFile(source: string, destination: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const input = fs.createReadStream(source);
      const output = fs.createWriteStream(destination);
      const gzip = zlib.createGzip({ level: this.compressLevel });

      input.pipe(gzip).pipe(output)
        .on('finish', resolve)
        .on('error', reject);
    });
  }

  private async cleanupOldLogs() {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - this.retentionDays);
    const cutoffStr = this.getDateStrFromDate(cutoff);
    const baseName = path.basename(this.baseLogPath, path.extname(this.baseLogPath));
    const regex = new RegExp(`^${baseName}-(\\d{4}-\\d{2}-\\d{2})\\.log(\\.gz)?$`);

    const files = await fs.promises.readdir(logDir);
    for (const file of files) {
      const match = file.match(regex);
      if (match && match[1] < cutoffStr) {
        const filePath = path.join(logDir, file);
        try {
          await fs.promises.unlink(filePath);
          console.log(`删除过期日志文件: ${filePath}`);
        } catch (err) {
          console.error(`删除 ${filePath} 失败`, err);
        }
      }
    }
  }

  private getDateStrFromDate(d: Date) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  /**
   * 记录 trace级别的日志。
   * @param obj - 要合并到日志中的对象。
   * @param msg - 日志消息，可以包含 pino 格式化占位符。
   * @param args - 用于格式化消息的参数。
   */
  public trace(obj: object, msg?: string, ...args: any[]): void;
  public trace(msg: string, ...args: any[]): void;
  public trace(objOrMsg: object | string, ...args: any[]): void {
    if (typeof objOrMsg === 'string') {
      this.logger.trace(objOrMsg, ...args);
    } else {
      this.logger.trace(objOrMsg, ...args);
    }
  }

  /**
   * 记录 debug 级别的日志。
   */
  public debug(obj: object, msg?: string, ...args: any[]): void;
  public debug(msg: string, ...args: any[]): void;
  public debug(objOrMsg: object | string, ...args: any[]): void {
    if (typeof objOrMsg === 'string') {
      this.logger.debug(objOrMsg, ...args);
    } else {
      this.logger.debug(objOrMsg, ...args);
    }
  }

  /**
   * 记录 info 级别的日志。
   */
  public info(obj: object, msg?: string, ...args: any[]): void;
  public info(msg: string, ...args: any[]): void;
  public info(objOrMsg: object | string, ...args: any[]): void {
    if (typeof objOrMsg === 'string') {
      this.logger.info(objOrMsg, ...args);
    } else {
      this.logger.info(objOrMsg, ...args);
    }
  }

  /**
   * 记录 warn 级别的日志。
   */
  public warn(obj: object, msg?: string, ...args: any[]): void;
  public warn(msg: string, ...args: any[]): void;
  public warn(objOrMsg: object | string, ...args: any[]): void {
    if (typeof objOrMsg === 'string') {
      this.logger.warn(objOrMsg, ...args);
    } else {
      this.logger.warn(objOrMsg, ...args);
    }
  }

  /**
   * 记录 error 级别的日志。
   * @param error - 一个 Error 对象。
   * @param msg - 可选的附加消息。
   */
  public error(error: Error, msg?: string, ...args: any[]): void;
  public error(obj: object, msg?: string, ...args: any[]): void;
  public error(msg: string, ...args: any[]): void;
  public error(objOrMsg: object | string, ...args: any[]): void {
    // pino 对 Error 对象有特殊处理，所以我们直接透传
    this.logger.error(objOrMsg, ...args);
  }

  /**
   * 记录 fatal 级别的日志。
   */
  public fatal(obj: object, msg?: string, ...args: any[]): void;
  public fatal(msg: string, ...args: any[]): void;
  public fatal(objOrMsg: object | string, ...args: any[]): void {
    if (typeof objOrMsg === 'string') {
      this.logger.fatal(objOrMsg, ...args);
    } else {
      this.logger.fatal(objOrMsg, ...args);
    }
  }


  close() {
    clearInterval(this.rotateTimer);
    this.stream.end();
  }

  private cleanupAndExit() {
    this.close();
    process.exit(0);
  }
}

export const logger = new DailyLogger(logPath);
