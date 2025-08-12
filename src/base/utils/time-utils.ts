import moment from "moment-timezone";

moment.tz.setDefault("Asia/Shanghai")

export function nowStr(format: string = "YYYY-MM-DD HH:mm:ss", timeZone?: number) {
  return moment().utcOffset(typeof (timeZone) === "number" ? timeZone : 8).format(format)
}