import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Jackie Ni",
	subtitle: "Hello! I'm Jackie Ni.",
	lang: "en", // Default language: English (users can toggle EN / 中文 in the navbar)
	themeColor: {
		hue: 210, // al-folio inspired refined academic cyan-blue
		fixed: true, // Hide the theme color picker button
	},
	banner: {
		enable: false, // Clean al-folio academic header without full-bleed banner
		src: "assets/images/demo-banner.png",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Projects,
		LinkPreset.About,
		{
			name: "GitHub",
			nameZh: "GitHub",
			url: "https://github.com/jackieni21",
			external: true,
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/demo-avatar.png",
	name: "Jackie Ni",
	bio: "Hello! I'm Jackie Ni.",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/jackieni21",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};
