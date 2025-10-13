import os from 'os';
import { logger } from './logger-utils';

function generateMachineId(): number {
	const interfaces = os.networkInterfaces();
	const ips = Object.values(interfaces)
		.flat()
		.filter(i => i !== undefined && !i.internal && i.address && i.family === 'IPv4')
		.map(i => i!.address)
		.join('');
	let hash = 0;
	for (let idx = 0; idx < ips.length; idx++) {
		hash = (hash << 5) - hash + ips.charCodeAt(idx);
		hash |= 0; // 转成32位整数
	}
	return Math.abs(hash) % 32;  // 5位workerId，范围0-31
}

function toBigInt(value: string | number | bigint | boolean): bigint {
	if (typeof value === 'boolean') return value ? 1n : 0n;
	if (typeof value === 'string') {
		if (!/^\d+$/.test(value)) throw new Error(`Invalid numeric string: ${value}`);
		return BigInt(value);
	}
	return BigInt(value);
}

export class Snowflake {
	private twepoch: bigint;
	private workerIdBits = 5n;
	private dataCenterIdBits = 5n;
	private sequenceBits = 12n;

	private maxWorkerId = -1n ^ (-1n << this.workerIdBits);      // 31
	private maxDataCenterId = -1n ^ (-1n << this.dataCenterIdBits); // 31

	private workerIdShift = this.sequenceBits; // 12
	private dataCenterIdShift = this.sequenceBits + this.workerIdBits; // 17
	private timestampLeftShift = this.sequenceBits + this.workerIdBits + this.dataCenterIdBits; // 22
	private sequenceMask = -1n ^ (-1n << this.sequenceBits); // 4095

	private lastTimestamp = -1n;

	private workerId: bigint;
	private dataCenterId: bigint;
	private sequence: bigint;

	/**
	 * 
	 * @param workerId 机器ID，范围0~31
	 * @param dataCenterId 数据中心ID，范围0~31
	 * @param sequence 起始序列号，0~4095
	 * @param twepoch 起始时间戳，默认2020-01-01
	 */
	constructor(
		workerId: string | number | bigint | boolean,
		dataCenterId: string | number | bigint | boolean,
		sequence: string | number | bigint | boolean,
		twepoch = 1577808000000n
	) {
		this.twepoch = twepoch;

		this.workerId = toBigInt(workerId);
		this.dataCenterId = toBigInt(dataCenterId);
		this.sequence = toBigInt(sequence);

		if (this.workerId > this.maxWorkerId || this.workerId < 0) {
			throw new Error(`workerId must be >= 0 and <= maxWorkerId [${this.maxWorkerId}]`);
		}
		if (this.dataCenterId > this.maxDataCenterId || this.dataCenterId < 0) {
			throw new Error(`dataCenterId must be >= 0 and <= maxDataCenterId [${this.maxDataCenterId}]`);
		}
	}

	private waitUntilNextMillis(lastTimestamp: bigint): bigint {
		let timestamp = this.currentTime();
		while (timestamp <= lastTimestamp) {
			timestamp = this.currentTime();
		}
		return timestamp;
	}

	private currentTime(): bigint {
		return BigInt(Date.now());
	}

	/**
	 * 生成下一个唯一ID
	 */
	public nextId(): bigint {
		let timestamp = this.currentTime();

		if (timestamp < this.lastTimestamp) {
			const offset = this.lastTimestamp - timestamp;
			logger.warn(`检测到时钟回拨，系统将等待 ${offset} 毫秒。`);
			while (timestamp < this.lastTimestamp) {
				timestamp = this.currentTime();
			}
		}

		if (timestamp === this.lastTimestamp) {
			this.sequence = (this.sequence + 1n) & this.sequenceMask;
			if (this.sequence === 0n) {
				timestamp = this.waitUntilNextMillis(this.lastTimestamp);
			}
		} else {
			this.sequence = 0n;
		}

		this.lastTimestamp = timestamp;

		return ((timestamp - this.twepoch) << this.timestampLeftShift) |
			(this.dataCenterId << this.dataCenterIdShift) |
			(this.workerId << this.workerIdShift) |
			this.sequence;
	}
}

// 生成机器码，范围0-31
const machineId = generateMachineId();

export const snowflake = new Snowflake(Number.parseInt(process.env.WORKID || "") || machineId, 1n, 0n);
/**
 * 快速生成ID的函数
 */
export function generateId(): bigint {
	return snowflake.nextId();
}
