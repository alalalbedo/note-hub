import {
	type NavBarConfig,
	type NavBarLink,
	type NavBarSearchConfig,
	NavBarSearchMethod,
} from "../types/navBarConfig";

// ============================================================================
// 导航栏配置 - 对齐 Hyde (Firefly-hyde) 结构，保留 Albedo 的小工具入口
// ============================================================================
const getDynamicNavBarConfig = (): NavBarConfig => {
	const links: NavBarLink[] = [];

	links.push(LinkPresets.Home);

	// 文章
	links.push({
		name: "文章",
		url: "#",
		icon: "material-symbols:article",
		children: [
			LinkPresets.Archive,
			LinkPresets.Categories,
			LinkPresets.Tags,
			LinkPresets.Series,
		],
	});

	// 社交
	links.push({
		name: "社交",
		url: "#",
		icon: "material-symbols:group",
		children: [LinkPresets.Friends, LinkPresets.Guestbook],
	});

	// 动态（朋友圈 / 动态）
	links.push({
		name: "动态",
		url: "#",
		icon: "material-symbols:bolt-rounded",
		keepDropdown: true,
		children: [LinkPresets.Moments, LinkPresets.Dynamic],
	});

	// 我的
	links.push({
		name: "我的",
		url: "#",
		icon: "material-symbols:person",
		children: [
			LinkPresets.Gallery,
			LinkPresets.Booknav,
			LinkPresets.Devices,
			LinkPresets.Music,
			LinkPresets.Projects,
			LinkPresets.Timeline,
			LinkPresets.Skills,
			LinkPresets.Places,
		],
	});

	// 更多
	links.push({
		name: "更多",
		url: "#",
		icon: "material-symbols:info",
		children: [LinkPresets.Sponsor, LinkPresets.About],
	});

	// 其它（下拉小工具等）
	links.push({
		name: "其它",
		url: "#",
		icon: "material-symbols:more-horiz",
		keepDropdown: true,
		children: [LinkPresets.Tools, LinkPresets.Analytics],
	});

	return { links } as NavBarConfig;
};

export const navBarSearchConfig: NavBarSearchConfig = {
	method: NavBarSearchMethod.PageFind,
};

// ============================================================================
// 链接预设
// ============================================================================
export const LinkPresets: Record<string, NavBarLink> = {
	Home: { name: "主页", url: "/", icon: "material-symbols:home" },
	Archive: { name: "归档", url: "/archive/", icon: "material-symbols:archive" },
	Categories: {
		name: "分类",
		url: "/categories/",
		icon: "material-symbols:folder-open-rounded",
	},
	Tags: { name: "标签", url: "/tags/", icon: "material-symbols:label" },
	Series: { name: "系列", url: "/series/", icon: "material-symbols:layers" },
	Friends: {
		name: "友链",
		url: "/friends/",
		icon: "material-symbols:link-2-rounded",
		pageKey: "friends",
	},
	Guestbook: {
		name: "留言",
		url: "/guestbook/",
		icon: "material-symbols:chat",
		pageKey: "guestbook",
	},
	Dynamic: {
		name: "动态",
		url: "/dynamic/",
		icon: "material-symbols:forum-rounded",
		pageKey: "dynamic",
	},
	Moments: {
		name: "朋友圈",
		url: "/moments/",
		icon: "material-symbols:rss-feed-rounded",
	},
	Projects: {
		name: "项目",
		url: "/projects/",
		icon: "material-symbols:work",
		pageKey: "projects",
	},
	Gallery: {
		name: "相册",
		url: "/gallery/",
		icon: "material-symbols:photo-library",
		pageKey: "gallery",
	},
	Booknav: {
		name: "书签导航",
		url: "/booknav/",
		icon: "material-symbols:bookmarks",
		pageKey: "booknav",
	},
	Devices: { name: "设备", url: "/devices/", icon: "material-symbols:devices" },
	Music: {
		name: "音乐",
		url: "/music/",
		icon: "material-symbols:music-note-rounded",
		pageKey: "music",
	},
	Timeline: {
		name: "时间线",
		url: "/timeline/",
		icon: "material-symbols:timeline",
	},
	Skills: {
		name: "技能",
		url: "/skills/",
		icon: "material-symbols:psychology",
	},
	Places: {
		name: "足迹",
		url: "/places/",
		icon: "material-symbols:location-on",
		pageKey: "places",
	},
	Analytics: {
		name: "站点统计",
		url: "/analytics/",
		icon: "material-symbols:monitoring-rounded",
	},
	Bilibili: {
		name: "哔哩哔哩",
		url: "/bilibili/",
		icon: "fa7-brands:bilibili",
		pageKey: "bilibili",
	},
	Bangumi: {
		name: "番组计划",
		url: "/bangumi/",
		icon: "material-symbols:movie",
		pageKey: "bangumi",
	},
	VNDB: {
		name: "VNDB",
		url: "/vndb/",
		icon: "material-symbols:chrome-reader-mode-rounded",
		pageKey: "vndb",
	},
	MAL: {
		name: "AnimeList",
		url: "/myanimelist/",
		icon: "material-symbols:menu-book",
		pageKey: "mal",
	},
	Tools: {
		name: "小工具",
		url: "/tools/",
		icon: "material-symbols:build-circle-rounded",
	},
	Sponsor: {
		name: "打赏",
		url: "/sponsor/",
		icon: "material-symbols:favorite",
		pageKey: "sponsor",
	},
	About: { name: "关于我", url: "/about/", icon: "material-symbols:person" },
};

export const navBarConfig: NavBarConfig = getDynamicNavBarConfig();
