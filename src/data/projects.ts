export interface ProjectHighlight {
	title: string;
	titleZh: string;
	detail: string;
	detailZh: string;
}

export interface ProjectItem {
	title: string;
	titleZh: string;
	role: string;
	roleZh: string;
	period: string;
	description: string;
	descriptionZh: string;
	highlights?: ProjectHighlight[];
	category: "agent" | "web" | "research";
	tags: string[];
	github?: string;
	demo?: string;
	featured?: boolean;
}

export interface EducationItem {
	school: string;
	schoolZh: string;
	location: string;
	locationZh: string;
	degree: string;
	degreeZh: string;
}

export interface AwardItem {
	year: string;
	title: string;
	titleZh: string;
	level: string;
	levelZh: string;
}

export interface CertificationItem {
	name: string;
	nameZh: string;
}

export const educationList: EducationItem[] = [
	{
		school: "Huzhou Normal University",
		schoolZh: "湖州师范大学",
		location: "Huzhou, Zhejiang",
		locationZh: "浙江 · 湖州",
		degree: "M.S. in Computer Science and Technology",
		degreeZh: "在读硕士研究生 · 计算机科学与技术",
	},
	{
		school: "Yuncheng University",
		schoolZh: "运城学院",
		location: "Yuncheng, Shanxi",
		locationZh: "山西 · 运城",
		degree: "B.Eng. in Network Engineering",
		degreeZh: "学士 · 网络工程",
	},
];

export const awardsList: AwardItem[] = [
	{
		year: "2026",
		title:
			"The 23rd China Post-Graduate Mathematical Contest in Modeling (Huawei Cup)",
		titleZh: "华为杯第二十三届中国研究生数学建模竞赛",
		level: "National Third Prize",
		levelZh: "国家三等奖",
	},
	{
		year: "2023",
		title:
			"Contemporary Undergraduate Mathematical Contest in Modeling (CUMCM)",
		titleZh: "高教社杯全国大学生数学建模竞赛",
		level: "Provincial First Prize",
		levelZh: "省级一等奖",
	},
	{
		year: "2023",
		title: "Group Programming Ladder Tournament (GPLT)",
		titleZh: "团体程序设计天梯赛",
		level: "Provincial Third Prize",
		levelZh: "省级三等奖",
	},
];

export const skillsData = {
	languages: "Python > C++ > Java",
	platform: "Linux",
	tooling: [
		"Asyncio",
		"Pydantic v2",
		"Textual",
		"JSON-RPC 2.0",
		"MCP",
		"uv",
		"ruff",
		"mypy",
	],
};

export const certificationsList: CertificationItem[] = [
	{
		name: "Software Designer (Intermediate, China Computer Technical Qualification)",
		nameZh: "软考中级（软件设计师）",
	},
	{
		name: "CET-4 (College English Test Band 4)",
		nameZh: "CET-4（大学英语四级）",
	},
];

export const projects: ProjectItem[] = [
	{
		title: "KamaClaude — Local AI Coding Agent Runtime",
		titleZh: "KamaClaude — 本地 AI Coding Agent 运行时系统",
		role: "Personal Project",
		roleZh: "个人项目",
		period: "2026.05 – 2026.06",
		description:
			"A local dual-process AI coding agent runtime built from scratch inspired by Claude Code, supporting a streaming interactive terminal, task planning, secure tool sandboxing, tiered memory, context compaction, multi-agent orchestration, and MCP ecosystem extensions.",
		descriptionZh:
			"参考 Claude Code 架构从零实现的本地双进程 AI 编程 Agent 系统，支持流式交互终端、任务规划、安全工具调用、分层记忆、上下文压缩及多智能体与 MCP 生态扩展。",
		highlights: [
			{
				title: "Dual-Process Async Architecture & Protocol",
				titleZh: "双进程异步架构与协议设计",
				detail:
					"Decoupled kama-core resident daemon and kama-tui (Textual) / CLI over asyncio TCP + JSON-RPC 2.0 NDJSON; enforced protocol contracts via Pydantic v2 Discriminated Unions, with EventBus & IpcEventBroadcaster for topic/scope-filtered real-time event streaming and full-chain Trace tracking.",
				detailZh:
					"采用 kama-core 常驻守护进程与 kama-tui（Textual）/ CLI 分离架构，基于 asyncio TCP 与 JSON-RPC 2.0 NDJSON 协议通信；通过 Pydantic v2 Discriminated Union 约束协议契约，结合 EventBus 与 IpcEventBroadcaster 实现按主题和作用域过滤的实时事件流推送及全链路 Trace 追踪。",
			},
			{
				title: "Agent Execution Loop & Tool Security Sandbox",
				titleZh: "Agent 执行循环与工具安全沙箱",
				detail:
					"Built a streaming Plan-Act-Observe loop with File, Shell, and task-dependency tools; designed a 4-tier static permission policy (with deny_patterns and workspace-escape heuristics) plus async suspended user approvals (once/session/persistent grants & timeouts), paired with argument validation and exponential backoff retries.",
				detailZh:
					"实现流式 Plan-Act-Observe 核心循环及文件、Shell、任务依赖管理等内置工具集；设计四层静态权限策略（含 deny_patterns 拦截与工作目录越界启发式检测）与异步挂起的用户审批机制（支持单次/会话级/持久化授权与超时控制），配合参数校验和指数退避重试保障执行安全与容错性。",
			},
			{
				title: "Tiered Memory & Controllable Context Compaction",
				titleZh: "分层记忆与可控上下文压缩",
				detail:
					"Implemented 3-tier memory combining persistent Threads, project-level context.md, and note_save notes; added oversized tool-output truncation and automatic 80% token-watermark detection that triggers an LLM 6-section structured handoff summary and in-place history compaction.",
				detailZh:
					"构建会话持久化（Thread）、项目级 context.md 与 note_save 笔记三层记忆体系；针对长程任务实现超长工具输出截断及 80% Token 水位自动检测，触发 LLM 生成六段式结构化交接摘要并就地压缩历史消息，保障多轮会话续航。",
			},
			{
				title: "Multi-Agent Orchestration & Ecosystem Extensions",
				titleZh: "多智能体编排与生态扩展",
				detail:
					"Built spawn_agent isolated cold-start sub-agent spawning supporting foreground blocking and background parallel execution with 3-tier TOML roles (planner/executor/reviewer); added YAML Frontmatter Markdown Skills and a custom stdio/TCP JSON-RPC 2.0 MCP Client for dynamic external tool discovery.",
				detailZh:
					"实现 spawn_agent 隔离冷启动子 Agent 派生机制，支持前台阻塞与后台并行执行及 planner/executor/reviewer 三级 TOML 角色配置；支持基于 YAML Frontmatter 的 Markdown Skills 扩展，并自研基于 stdio/TCP 的 JSON-RPC 2.0 MCP Client，实现外部工具动态发现与接入。",
			},
			{
				title: "Engineering Quality Assurance",
				titleZh: "工程质量保障",
				detail:
					"Adopted strict uv + ruff + mypy type-checking standards with auto-generated protocol docs and single-source consistency verification scripts, covering 260+ unit tests and real-daemon end-to-end integration tests.",
				detailZh:
					"采用 uv + ruff + mypy 严格类型检查规范，配套协议文档自动生成与同源校验脚本，覆盖 260+ 单元测试及真实守护进程端到端集成测试。",
			},
		],
		category: "agent",
		tags: [
			"Python 3.12",
			"Asyncio",
			"Pydantic v2",
			"Textual",
			"JSON-RPC 2.0",
			"MCP",
		],
		github: "https://github.com/jackieni21",
		featured: true,
	},
	{
		title: "jackieni21.github.io",
		titleZh: "个人主页与技术博客（jackieni21.github.io）",
		role: "Personal Project",
		roleZh: "个人项目",
		period: "2026.12",
		description:
			"My bilingual personal website and blog built with Astro, Tailwind CSS, and Pagefind, styled after al-folio and deployed automatically via GitHub Actions.",
		descriptionZh:
			"基于 Astro、Tailwind CSS 与 Pagefind 构建的中英双语个人主页与技术博客，参考 al-folio 学术极简风格，并通过 GitHub Actions 自动部署至 GitHub Pages。",
		category: "web",
		tags: ["Astro", "TypeScript", "Tailwind CSS", "GitHub Actions"],
		github: "https://github.com/jackieni21/jackieni21.github.io",
		demo: "https://jackieni21.github.io/",
		featured: false,
	},
];
