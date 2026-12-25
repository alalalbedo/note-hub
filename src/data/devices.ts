// 设备数据配置文件（留空，按需填写）
export interface Device {
	name: string;
	image: string;
	specs: string;
	description: string;
	link: string;
	price?: string;
}
export type DeviceCategory = Record<string, Device[]> & { 自定义?: Device[] };
export const devicesData: DeviceCategory = {};
