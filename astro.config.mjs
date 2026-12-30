import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import svelte from "@astrojs/svelte";
import starlightLinksValidator from "starlight-links-validator";
import starlightThemeRapide from "starlight-theme-rapide";
import tailwindcss from "@tailwindcss/vite";
import sidebarConfig from "./generate-sidebar.js";
import {
  createTypesensePlugin,
  typesenseConfig,
} from "./typesense-config.mjs";

const buildProfile =
  process.env.WORDBOOK_BUILD_PROFILE === "release" ? "release" : "local";
const isReleaseBuild = buildProfile === "release";
const siteUrl = new URL(
  process.env.PUBLIC_SITE_URL || "https://www.lovezy.win/"
).toString();
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  `connect-src 'self' ${typesenseConfig.connectOrigin} https://typesense.yuxuanda.cn https://www.lovezy.win https://www.google-analytics.com`,
  "frame-src 'self' https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");
const starlightPlugins = [starlightThemeRapide()];

const typesensePlugin = createTypesensePlugin();
if (typesensePlugin) {
  starlightPlugins.push(typesensePlugin);
}

if (isReleaseBuild) {
  starlightPlugins.unshift(starlightLinksValidator());
}

// https://astro.build/config
export default defineConfig({
  server: {
    port: 6969,
    host: true,
    headers: {
      "Content-Security-Policy": contentSecurityPolicy,
    },
  },
  site: siteUrl,
  // 构建优化配置
  build: {
    inlineStylesheets: "auto",
    assets: "_astro",
  },
  compressHTML: true,
  scopedStyleStrategy: "class",
  // 图片优化
  image: {
    remotePatterns: [{ protocol: "https" }],
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
  // 预取配置 - 按需预取，避免过度请求
  prefetch: {
    prefetchAll: false,
    defaultStrategy: "hover",
  },
  integrations: [
    svelte(),
    starlight({
      plugins: starlightPlugins,
      title: "GPT Wordbook",
      social: [
        {
          icon: "mastodon",
          label: "Mastodon",
          href: "https://www.lovezy.win",
        },
        { icon: "telegram", label: "Telegram", href: "https://t.me/lovezy" },
        {
          icon: "external",
          label: "GPT Wordbook",
          href: "https://www.lovezy.win/",
        },
        {
          icon: "youtube",
          label: "YouTube",
          href: "https://www.youtube.com/@lovezy",
        },
        {
          icon: "facebook",
          label: "Facebook",
          href: "https://www.facebook.com/lovezy",
        },
        { icon: "x.com", label: "X", href: "https://x.com/lovezy" },
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/lovezy/gpt-wordbook",
        },
      ],
      customCss: [
        "./src/assets/styles/tailwind.css",
        "./src/assets/styles/custom.css",
      ],
      components: {
        // Override the default `MarkdownContent` component.
        MarkdownContent: "./src/components/MarkdownContent.astro",
        Head: "./src/components/CustomHead.astro",
        Footer: "./src/components/Footer.astro",
      },
      logo: {
        src: "./src/assets/images/logo.svg",
      },
      pagefind: false,
      lastUpdated: false,
      pagination: true,
      defaultLocale: "root",
      locales: {
        root: {
          label: "简体中文",
          lang: "zh-CN",
        },
      },
      head: [
        // Canonical URL
        {
          tag: "link",
          attrs: {
            rel: "canonical",
            href: "https://lovezy.win/",
          },
        },
        // Humans.txt
        {
          tag: "link",
          attrs: {
            rel: "author",
            type: "text/plain",
            href: "/humans.txt",
          },
        },
        // 语言标签
        {
          tag: "link",
          attrs: {
            rel: "alternate",
            hreflang: "zh-CN",
            href: "https://lovezy.win/",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "alternate",
            hreflang: "x-default",
            href: "https://lovezy.win/",
          },
        },
        // 基础 SEO Meta 标签
        {
          tag: "meta",
          attrs: {
            name: "robots",
            content:
              "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "googlebot",
            content: "index, follow",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "keywords",
            content:
              "GPT Wordbook,英语单词书,GPT-4,单词学习,词根词缀,英语词汇,AI学习,词汇记忆,英语学习,单词记忆技巧",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "author",
            content: "lovezy",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "language",
            content: "zh-CN",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "revisit-after",
            content: "7 days",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "format-detection",
            content: "telephone=no",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "apple-touch-icon",
            sizes: "180x180",
            href: "/apple-touch-icon.png",
          },
        },
        {
          tag: "link",
          attrs: {
            href: "/manifest.json",
            rel: "manifest",
          },
        },
        // Twitter Card Meta 标签
        {
          tag: "meta",
          attrs: {
            name: "twitter:card",
            content: "summary_large_image",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:site",
            content: "@lovezy",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:creator",
            content: "@lovezy",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:title",
            content: "AI 赋能的深度词汇学习平台",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:description",
            content:
              "AI 驱动的深度英语词汇学习平台，精选 11000+ 核心词汇，利用 GPT 模型深度解析每个单词的词义、发音、例句、词根、词缀、同义词、反义词、文化内涵与使用场景，从理解本质出发构建长期记忆。",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:image",
            content: "https://lovezy.win/summary.png",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:image:alt",
            content:
              "AI 赋能的深度词汇学习平台 预览图",
          },
        },
        // Open Graph Meta 标签 (使用 property 而非 name)
        {
          tag: "meta",
          attrs: {
            property: "og:type",
            content: "website",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:url",
            content: "https://lovezy.win/",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:site_name",
            content: "GPT Wordbook",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:title",
            content: "AI 赋能的深度词汇学习平台",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:description",
            content:
              " AI 驱动的深度英语词汇学习平台，精选 11000+ 核心词汇，利用 GPT 模型深度解析每个单词的词义、发音、例句、词根、词缀、同义词、反义词、文化内涵与使用场景，从理解本质出发构建长期记忆。",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image",
            content: "https://lovezy.win/hero.png",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image:width",
            content: "1200",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image:height",
            content: "676",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image:alt",
            content:
              " AI 赋能的深度词汇学习平台 预览图",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:locale",
            content: "zh_CN",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "theme-color",
            content: "#fefefe",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "theme-color",
            media: "(prefers-color-scheme: dark)",
            content: "#1e293b",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "apple-mobile-web-app-capable",
            content: "yes",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "apple-mobile-web-app-status-bar-style",
            content: "black-translucent",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "apple-mobile-web-app-title",
            content: "AI 单词汇",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "mobile-web-app-capable",
            content: "yes",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "application-name",
            content: "AI 单词汇",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "msapplication-TileColor",
            content: "#fefefe",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "google-adsense-account",
            content: "ca-pub-8586652723015758",
          },
        },
        // Google Analytics - bootstrap gtag immediately so early events queue;
        // defer loading the gtag.js library itself until window load.
        {
          tag: "script",
          content:
            "window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};gtag('js',new Date());gtag('config','G-D3DYLSSL3T',{'anonymize_ip':true,'cookie_flags':'SameSite=None;Secure'});window.addEventListener('load',function(){var s=document.createElement('script');s.src='https://www.googletagmanager.com/gtag/js?id=G-D3DYLSSL3T';s.async=true;document.head.appendChild(s);});",
        },
        // Google AdSense - 延迟加载
        {
          tag: "script",
          content:
            "window.addEventListener('load',function(){var s=document.createElement('script');s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8586652723015758';s.async=true;s.crossOrigin='anonymous';document.head.appendChild(s)});",
        },
      ],
      sidebar: sidebarConfig,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssCodeSplit: true,
      minify: "esbuild",
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["svelte"],
          },
        },
      },
    },
    ssr: {
      noExternal: ["@lovezy/snapdom"],
    },
    optimizeDeps: {
      include: ["@lovezy/snapdom"],
    },
  },
});
