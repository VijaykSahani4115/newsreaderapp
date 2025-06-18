import AsyncStorage from '@react-native-async-storage/async-storage';
import { Article } from '../types/article';

const STORAGE_KEY = 'BOOKMARKED_ARTICLES';

export async function getBookmarks(): Promise<Article[]> {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
}

export async function toggleBookmark(article: Article): Promise<void> {
  const bookmarks = await getBookmarks();
  const exists = bookmarks.some((a) => a.url === article.url);
  const updated = exists
    ? bookmarks.filter((a) => a.url !== article.url)
    : [article, ...bookmarks];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}
