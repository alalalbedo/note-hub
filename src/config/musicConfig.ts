import type {
	MusicPlayerConfig,
	MusicVisualizerConfig,
} from "../types/musicConfig";

// 音乐可视化配置
export const musicVisualizerConfig: MusicVisualizerConfig = {
	amplitude: 1.5,
	smoothing: 0.8,
	fftSize: 256,
	gridSize: 64,
	rotationSpeed: 0.2,
	background: {
		dark: "#0a0a15",
		light: "#ffffff",
	},
};

// 音乐播放器配置
export const musicPlayerConfig: MusicPlayerConfig = {
	// 是否在导航栏显示音乐播放器入口
	showInNavbar: true,

	// 是否在侧边栏显示音乐播放器组件
	showInSidebar: true,

	// 使用方式："meting" 使用 Meting API，"local" 使用本地音乐列表
	// 用 local：网易云免费接口只能拿到 30 秒试听，本地文件是完整 3:32 版
	mode: "local",

	// 默认音量 (0-1)
	volume: 0.7,

	// 播放模式：'list'=列表循环, 'one'=单曲循环, 'random'=随机播放
	playMode: "list",

	// 是否显启用歌词（已有完整 LRC 歌词，开启）
	showLyrics: true,

	// 是否启用底部悬浮歌词（桌面端为三行歌词，移动端为一行歌词，播放时显示允许手动关闭，重新播放后会再次展示）
	showFloatingLyrics: true,

	// Meting API 配置
	meting: {
		// Meting API 地址（用injahow这个，实测可用；官方 api.i-meto.com 已失效）
		api: "https://api.injahow.cn/meting/?server=:server&type=:type&id=:id",
		// 音乐平台：netease=网易云音乐, tencent=QQ音乐, kugou=酷狗音乐, xiami=虾米音乐, baidu=百度音乐
		server: "netease",
		// 类型：song=单曲, playlist=歌单, album=专辑, search=搜索, artist=艺术家
		type: "song",
		// 歌单/专辑/单曲 ID 或搜索关键词（world.execute (me) ; - Mili）
		id: "435278010",
		// 认证 token（可选）
		auth: "",
		// 备用 API 配置（当主 API 失败时使用）
		fallbackApis: [
			"https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id",
		],
	},

	// 本地音乐配置（当 mode 为 'local' 时使用）
	local: {
		playlist: [
			{
				name: "world.execute(me);",
				artist: "Mili",
				url: "/assets/music/world-execute-me.m4a",
				cover: "/assets/music/cover/world-execute-me.jpg",
				lrc: "/assets/music/lrc/world-execute-me.lrc",
			},
			{
				name: "迷途羔羊",
				artist: "张震岳/大渊(顽童MJ116)",
				url: "/assets/music/迷途羔羊.mp3",
				cover: "/assets/music/cover/迷途羔羊.jpg",
				lrc: "/assets/music/lrc/迷途羔羊.lrc",
			},
		],
	},
};
