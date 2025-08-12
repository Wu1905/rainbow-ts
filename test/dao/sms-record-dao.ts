import { daoUtils } from "@/base/utils/postgre-utils";

export async function insertSmsRecord(
  carrierCode: string,
  phone: string,
  success: boolean,
  other: Record<string, any>
) {
  await daoUtils.$executeRaw`
    INSERT INTO sms_record (carrier_code, phone, success, other)
    VALUES (
      ${carrierCode},
      ${phone},
      ${success},
      ${JSON.stringify(other)}::jsonb
    )
  `
}