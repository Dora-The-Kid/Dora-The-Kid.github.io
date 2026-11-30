export type Language = 'zh' | 'en';

export const languages = ['zh', 'en'] as const;

export const siteText = {
  zh: {
    htmlLang: 'zh-CN',
    name: '薏仁汤',
    description: '风物长宜放眼量',
    motto: '无限风光在险峰。',
    home: '返回首页',
    navigation: '主导航',
    essays: '文章',
    notes: '随想',
    index: '索引',
    about: '关于',
    search: '搜索文章',
    subscribe: '订阅',
    language: '语言',
    skip: '跳到正文',
    useLight: '切换到浅色主题',
    useDark: '切换到暗色主题',
  },
  en: {
    htmlLang: 'en',
    name: 'Yi Ren Soup',
    description: 'Always take the long view.',
    motto: 'What is now proved was once only imagin\'d.',
    home: 'Back to home',
    navigation: 'Main navigation',
    essays: 'Essays',
    notes: 'Notes',
    index: 'Index',
    about: 'About',
    search: 'Search essays',
    subscribe: 'Subscribe',
    language: 'Language',
    skip: 'Skip to content',
    useLight: 'Switch to light theme',
    useDark: 'Switch to dark theme',
  },
} as const;

export function homePath(lang: Language) {
  return lang === 'en' ? '/en/' : '/';
}

export function articlePath(lang: Language, slug: string) {
  return `${homePath(lang)}articles/${slug}/`;
}

export function feedPath(lang: Language) {
  return `${homePath(lang)}rss.xml`;
}
