import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { z } from 'astro:content';

const date = z.string().datetime({ offset: true });
const article = z.object({
  title: z.string().min(1),
});

const zenn = z.object({
  articles: z.array(
    article.extend({
      slug: z.string().min(1),
      path: z.string().startsWith('/'),
      published_at: date,
      body_updated_at: date.nullish(),
    }),
  ),
});

const qiita = z.array(
  article.extend({
    id: z.string().min(1),
    url: z.string().url().startsWith('https://qiita.com/'),
    created_at: date,
    updated_at: date,
  }),
);

const cacheDir = '.cache/external-posts';

async function fetchFeed<T>(
  source: string,
  url: string,
  schema: z.ZodType<T>,
): Promise<T | undefined> {
  const file = `${cacheDir}/${source}.json`;
  let feed: T;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    feed = schema.parse(await response.json());
  } catch (error) {
    console.warn(`[${source}] Fetch failed, trying cached posts:`, error);
    try {
      return schema.parse(JSON.parse(await readFile(file, 'utf8')));
    } catch (cacheError) {
      console.warn(`[${source}] No usable cache, skipping posts:`, cacheError);
      return;
    }
  }

  try {
    await mkdir(cacheDir, { recursive: true });
    const temp = `${file}.${process.pid}.tmp`;
    await writeFile(temp, JSON.stringify(feed));
    await rename(temp, file);
  } catch (error) {
    console.warn(`[${source}] Could not save posts:`, error);
  }
  return feed;
}

export async function loadZenn() {
  const feed = await fetchFeed(
    'zenn',
    'https://zenn.dev/api/articles?username=nishitaku',
    zenn,
  );
  return (feed?.articles ?? []).map((article) => ({
    id: article.slug,
    title: article.title,
    pubDate: article.published_at,
    updatedDate: article.body_updated_at ?? undefined,
    link: `https://zenn.dev${article.path}`,
    tags: ['zenn'],
  }));
}

export async function loadQiita() {
  const feed = await fetchFeed(
    'qiita',
    'https://qiita.com/api/v2/items?page=1&per_page=100&query=user:nishitaku',
    qiita,
  );
  return (feed ?? []).map((article) => ({
    id: article.id,
    title: article.title,
    pubDate: article.created_at,
    updatedDate: article.updated_at,
    link: article.url,
    tags: ['qiita'],
  }));
}
