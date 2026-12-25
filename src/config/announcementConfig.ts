import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题
	title: "📢 欢迎来访者",

	// 公告内容
	content:
		"👋🏻 Hi，我是 Albedo，欢迎来到我的笔记库！这里记录技术学习与个人整理。",

	// 是否允许用户关闭公告
	closable: true,

	links: [
		{
			enable: true,
			text: "了解更多",
			url: "/about/",
			external: false,
		},
	],
};
