import type { SidebarLayoutConfig } from "../types/sidebarConfig";

/**
 * 侧边栏布局配置 - 对齐 Hyde (Firefly-hyde) 双侧栏风格
 * 只启用不依赖外部账号与后端服务的小工具
 */
export const sidebarLayoutConfig: SidebarLayoutConfig = {
	enable: true,
	position: "both",
	tabletSidebar: "left",
	hideSidebarOnPostPage: false,
	noSidebarContentWidth: 0.6,

	leftComponents: [
		{ type: "profile", enable: true, position: "top", showOnPostPage: true },
		{
			type: "announcement",
			enable: true,
			position: "top",
			showOnPostPage: true,
		},
		{ type: "music", enable: true, position: "top", showOnPostPage: true },
		{
			type: "categories",
			enable: true,
			position: "sticky",
			showOnPostPage: true,
			specificConfig: { collapseThreshold: 5 },
		},
		{
			type: "tags",
			enable: true,
			position: "sticky",
			showOnPostPage: true,
			specificConfig: { collapseThreshold: 10 },
		},
		{
			type: "quoteOfTheDay",
			enable: true,
			position: "sticky",
			showOnPostPage: false,
		},
	],

	rightComponents: [
		{
			type: "timeGreeting",
			enable: true,
			position: "top",
			showOnPostPage: false,
		},
		{ type: "festival", enable: true, position: "top", showOnPostPage: false },
		{ type: "weather", enable: true, position: "top", showOnPostPage: false },
		{ type: "stats", enable: true, position: "top", showOnPostPage: false },
		{
			type: "siteInfo",
			enable: true,
			position: "top",
			showOnPostPage: false,
			specificConfig: { siteInfo: { unknownBuildPlatform: "GitHub Pages" } },
		},
		{
			type: "calendar",
			enable: true,
			showTitle: false,
			position: "sticky",
			showOnPostPage: false,
			specificConfig: { calendar: { showHeatmap: true } },
		},
		{
			type: "sidebarToc",
			enable: true,
			position: "sticky",
			showOnPostPage: true,
			hideOnNonPostPage: true,
		},
		{
			type: "schedule",
			enable: true,
			position: "sticky",
			showOnPostPage: false,
		},
	],

	mobileBottomComponents: [
		{ type: "profile", enable: true, showOnPostPage: true },
		{ type: "announcement", enable: true, showOnPostPage: true },
		{
			type: "categories",
			enable: true,
			showOnPostPage: true,
			specificConfig: { collapseThreshold: 5 },
		},
		{
			type: "tags",
			enable: true,
			showOnPostPage: true,
			specificConfig: { collapseThreshold: 10 },
		},
		{ type: "quoteOfTheDay", enable: true, showOnPostPage: true },
		{ type: "festival", enable: true, showOnPostPage: true },
		{ type: "weather", enable: true, showOnPostPage: true },
		{ type: "stats", enable: true, showOnPostPage: true },
		{ type: "siteInfo", enable: true, showOnPostPage: true },
		{ type: "music", enable: true, showOnPostPage: true },
		{ type: "schedule", enable: true, showOnPostPage: false },
	],
};
