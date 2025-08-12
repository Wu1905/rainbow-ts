export function safeToString(value: any): string {
  try {
    if (value === null) return "null";
    if (value === undefined) return "undefined";

    // 已是字符串
    if (typeof value === "string") return value;

    // Error 对象
    if (value instanceof Error) {
      return `${value.name}: ${value.message}\n${value.stack}`;
    }

    // 对象或数组
    if (typeof value === "object") {
      return JSON.stringify(value, null, 2);
    }

    // 其他基本类型
    return String(value);
  } catch (err) {
    // 更健壮的错误信息提取方式
    const fallback = (() => {
      if (typeof err === "string") return err;
      if (err instanceof Error) return `${err.name}: ${err.message}`;
      try {
        return JSON.stringify(err);
      } catch {
        return String(err);
      }
    })();
    return `[Unserializable value: ${fallback}]`;
  }
}