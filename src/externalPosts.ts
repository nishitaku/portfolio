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

// 取得に成功したデータの保存先。
// CIでは .github/workflows/deploy.yml の actions/cache がこのディレクトリを
// ビルドの前に復元し、ジョブ終了後に保存するので、次回のビルドに引き継がれる。
const cacheDir = '.cache/external-posts';

// 外部APIから記事を取得する。ビルド時（Content Layerの同期時）にだけ呼ばれる。
// 1. 10秒のタイムアウト付きで取得し、HTTPステータスとスキーマを検証する
// 2. 失敗したら、前回成功時のキャッシュを検証してから返す
// 3. キャッシュも使えなければ undefined を返す（そのサービスの記事は0件になる）
// 4. 成功したら、検証済みのデータ（スキーマにある項目だけ）でキャッシュを更新する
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
    // キャッシュの中身が壊れていたり古い形式だったりする場合に備え、ここでも検証する
    try {
      return schema.parse(JSON.parse(await readFile(file, 'utf8')));
    } catch (cacheError) {
      console.warn(`[${source}] No usable cache, skipping posts:`, cacheError);
      return;
    }
  }

  // 書き込み途中で止まっても壊れたファイルが残らないよう、一時ファイルに書いてから rename で置き換える。
  // 保存に失敗しても、取得したデータでビルドは続ける。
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
