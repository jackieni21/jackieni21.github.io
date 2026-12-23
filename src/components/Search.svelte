<script lang="ts">
import Icon from "@iconify/svelte";
import { url } from "@utils/url-utils.ts";
import { onMount } from "svelte";
import type { SearchResult } from "@/global";

let keywordDesktop = "";
let keywordMobile = "";
let result: SearchResult[] = [];
let isSearching = false;
let pagefindLoaded = false;
let initialized = false;
let lang: "en" | "zh" = "en";

const fakeResult: SearchResult[] = [
	{
		url: url("/"),
		meta: {
			title: "This Is a Fake Search Result",
		},
		excerpt:
			"Because the search cannot work in the <mark>dev</mark> environment.",
	},
];

const togglePanel = () => {
	const panel = document.getElementById("search-panel");
	panel?.classList.toggle("float-panel-closed");
};

const setPanelVisibility = (show: boolean, isDesktop: boolean): void => {
	const panel = document.getElementById("search-panel");
	if (!panel || !isDesktop) return;

	if (show) {
		panel.classList.remove("float-panel-closed");
	} else {
		panel.classList.add("float-panel-closed");
	}
};

const search = async (keyword: string, isDesktop: boolean): Promise<void> => {
	if (!keyword) {
		setPanelVisibility(false, isDesktop);
		result = [];
		return;
	}

	if (!initialized) {
		return;
	}

	isSearching = true;

	try {
		let searchResults: SearchResult[] = [];

		if (import.meta.env.PROD && pagefindLoaded && window.pagefind) {
			const response = await window.pagefind.search(keyword);
			searchResults = await Promise.all(
				response.results.map((item) => item.data()),
			);
		} else if (import.meta.env.DEV) {
			searchResults = fakeResult;
		} else {
			searchResults = [];
		}

		result = searchResults;
		setPanelVisibility(result.length > 0, isDesktop);
	} catch (error) {
		console.error("Search error:", error);
		result = [];
		setPanelVisibility(false, isDesktop);
	} finally {
		isSearching = false;
	}
};

onMount(() => {
	lang = document.documentElement.getAttribute("data-lang") === "zh" ? "zh" : "en";
	const handleLangChange = (e: Event) => {
		const next = (e as CustomEvent).detail;
		lang = next === "zh" ? "zh" : "en";
	};
	document.addEventListener("langchange", handleLangChange);

	const initializeSearch = () => {
		initialized = true;
		pagefindLoaded =
			typeof window !== "undefined" &&
			!!window.pagefind &&
			typeof window.pagefind.search === "function";
		if (keywordDesktop) search(keywordDesktop, true);
		if (keywordMobile) search(keywordMobile, false);
	};

	if (import.meta.env.DEV) {
		initializeSearch();
	} else {
		document.addEventListener("pagefindready", () => {
			initializeSearch();
		});
		document.addEventListener("pagefindloaderror", () => {
			initializeSearch();
		});

		setTimeout(() => {
			if (!initialized) {
				initializeSearch();
			}
		}, 2000);
	}

	return () => {
		document.removeEventListener("langchange", handleLangChange);
	};
});

$: if (initialized && keywordDesktop) {
	(async () => {
		await search(keywordDesktop, true);
	})();
}

$: if (initialized && keywordMobile) {
	(async () => {
		await search(keywordMobile, false);
	})();
}
</script>

<!-- search bar for desktop view -->
<div id="search-bar" class="hidden lg:flex transition-all items-center h-9 mr-1 rounded-md border border-[var(--line-divider)]
      bg-black/[0.02] hover:bg-black/[0.04] focus-within:bg-black/[0.04]
      dark:bg-white/[0.03] dark:hover:bg-white/[0.07] dark:focus-within:bg-white/[0.07]
">
    <Icon icon="material-symbols:search" class="absolute text-[1.1rem] pointer-events-none ml-2.5 transition my-auto text-black/40 dark:text-white/40"></Icon>
    <input placeholder={lang === "zh" ? "搜索" : "Search"} bind:value={keywordDesktop} on:focus={() => search(keywordDesktop, true)}
           class="transition-all pl-8 pr-2 text-sm bg-transparent outline-0
         h-full w-28 focus:w-44 text-black/75 dark:text-white/75 placeholder:text-black/40 dark:placeholder:text-white/40"
    >
</div>

<!-- toggle btn for phone/tablet view -->
<button on:click={togglePanel} aria-label="Search Panel" id="search-switch"
        class="btn-plain scale-animation lg:!hidden rounded-md w-9 h-9 active:scale-90">
    <Icon icon="material-symbols:search" class="text-[1.2rem]"></Icon>
</button>

<!-- search panel -->
<div id="search-panel" class="float-panel float-panel-closed search-panel absolute md:w-[26rem]
top-[4.25rem] left-4 md:left-[unset] right-4 shadow-xl rounded-lg p-2">

    <!-- search bar inside panel for phone/tablet -->
    <div id="search-bar-inside" class="flex relative lg:hidden transition-all items-center h-10 rounded-md border border-[var(--line-divider)]
      bg-black/[0.02] dark:bg-white/[0.04]
  ">
        <Icon icon="material-symbols:search" class="absolute text-[1.15rem] pointer-events-none ml-3 transition my-auto text-black/40 dark:text-white/40"></Icon>
        <input placeholder={lang === "zh" ? "搜索文章..." : "Search posts..."} bind:value={keywordMobile}
               class="pl-9 pr-3 absolute inset-0 text-sm bg-transparent outline-0
               text-black/80 dark:text-white/80"
        >
    </div>

    <!-- search results -->
    {#each result as item}
        <a href={item.url}
           class="transition first-of-type:mt-2 lg:first-of-type:mt-0 group block
       rounded-md text-base px-3 py-2 hover:bg-[var(--btn-plain-bg-hover)] active:bg-[var(--btn-plain-bg-active)]">
            <div class="transition text-90 inline-flex font-semibold group-hover:text-[var(--primary)]">
                {item.meta.title}<Icon icon="fa6-solid:chevron-right" class="transition text-[0.7rem] translate-x-1 my-auto text-[var(--primary)]"></Icon>
            </div>
            <div class="transition text-xs text-50 mt-0.5">
                {@html item.excerpt}
            </div>
        </a>
    {/each}
</div>

<style>
  input:focus {
    outline: 0;
  }
  .search-panel {
    max-height: calc(100vh - 100px);
    overflow-y: auto;
  }
</style>
