import type { APIRoute } from 'astro';
import { getArticleFeed } from '../lib/articles';

export const GET: APIRoute = (context) => getArticleFeed('zh', context);
