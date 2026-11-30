import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import rss from '@astrojs/rss';
import { articlePath, homePath, siteText, type Language } from './site';

export async function getArticles(lang: Language) {
  const entries = await getCollection(lang === 'zh' ? 'zhArticles' : 'enArticles');
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getArticleFeed(lang: Language, context: APIContext) {
  const entries = await getArticles(lang);
  const copy = siteText[lang];
  return rss({
    title: copy.name,
    description: copy.description,
    site: new URL(homePath(lang), context.site ?? context.url),
    customData: `<language>${copy.htmlLang}</language>`,
    trailingSlash: true,
    items: entries.filter(({ data }) => !data.demo).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: articlePath(lang, id),
      categories: data.tags,
    })),
  });
}
