import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { LinkPreset, type NavBarLink } from "@/types/config";

export const LinkPresets: { [key in LinkPreset]: NavBarLink } = {
	[LinkPreset.Home]: {
		name: i18n(I18nKey.home),
		nameZh: "首页",
		url: "/",
	},
	[LinkPreset.Projects]: {
		name: "Projects",
		nameZh: "项目",
		url: "/projects/",
	},
	[LinkPreset.About]: {
		name: i18n(I18nKey.about),
		nameZh: "关于我",
		url: "/about/",
	},
	[LinkPreset.Archive]: {
		name: i18n(I18nKey.archive),
		nameZh: "归档",
		url: "/archive/",
	},
};
