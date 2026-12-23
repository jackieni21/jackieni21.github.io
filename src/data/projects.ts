export interface ProjectItem {
	title: string;
	titleZh: string;
	description: string;
	descriptionZh: string;
	category: "web" | "research" | "tools";
	year: string;
	tags: string[];
	github?: string;
	demo?: string;
	featured?: boolean;
}

export interface NewsItem {
	date: string;
	content: string;
	contentZh: string;
}

export const projects: ProjectItem[] = [
	{
		title: "jackieni21.github.io",
		titleZh: "个人博客网站（jackieni21.github.io）",
		description:
			"My bilingual personal website and technical blog built with Astro, Tailwind CSS, and Pagefind, styled after al-folio and deployed automatically via GitHub Actions.",
		descriptionZh:
			"基于 Astro、Tailwind CSS 与 Pagefind 构建的中英双语个人主页与技术博客，参考 al-folio 学术极简风格，并通过 GitHub Actions 自动部署至 GitHub Pages。",
		category: "web",
		year: "2026",
		tags: ["Astro", "TypeScript", "Tailwind CSS", "GitHub Actions"],
		github: "https://github.com/jackieni21/jackieni21.github.io",
		demo: "https://jackieni21.github.io/",
		featured: true,
	},
	{
		title: "Project Showcase Template",
		titleZh: "精选项目展示示例",
		description:
			"A placeholder card for your upcoming open-source work, research prototype, or engineering project. Edit src/data/projects.ts anytime to add your own repositories.",
		descriptionZh:
			"用于展示你的开源作品、研究原型或工程项目的示例卡片。随时编辑 src/data/projects.ts 即可替换为你自己的项目与仓库链接。",
		category: "research",
		year: "2026",
		tags: ["Open Source", "Notes", "Coming Soon"],
		github: "https://github.com/jackieni21",
		featured: true,
	},
];

export const newsItems: NewsItem[] = [
	{
		date: "2026-12",
		content:
			"Launched my new bilingual personal website inspired by al-folio on GitHub Pages.",
		contentZh: "在 GitHub Pages 上线了全新的 al-folio 风格中英双语个人网站。",
	},
	{
		date: "2026-12",
		content:
			"Published my first post and set up automated deployment with GitHub Actions.",
		contentZh: "发布了第一篇博客文章，并完成了 GitHub Actions 自动化构建部署。",
	},
];
