import { render } from "art-template"

/**
 * @param template 模板字符串，如 "Hello {{name}}"
 * @param data 模板数据对象
 * @returns 渲染后的字符串
 */
export function renderTemplate(template: string, data: any, options?: any): string {
  return render(template, data || {}, options) || "";
}