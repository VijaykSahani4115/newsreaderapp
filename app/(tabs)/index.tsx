import { useEffect, useState } from 'react';
import { FlatList, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Article } from '../../types/article';
import { fetchNews } from '../../lib/api';
import ArticleCard from '../../components/ArticleCard';
import { getBookmarks, toggleBookmark } from '../../lib/storage';

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [bookmarked, setBookmarked] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      const data = await fetchNews();
      setArticles(data);
      const saved = await getBookmarks();
      setBookmarked(saved.map((a) => a.url));
      setLoading(false);
    };
    load();
  }, []);

  const handleBookmark = async (article: Article) => {
    await toggleBookmark(article);
    const saved = await getBookmarks();
    setBookmarked(saved.map((a) => a.url));
  };

  return loading ? (
    <ActivityIndicator size="large" />
  ) : (
    <FlatList
      data={articles}
      keyExtractor={(item) => item.url}
      renderItem={({ item }) => (
        <ArticleCard
          article={item}
          isBookmarked={bookmarked.includes(item.url)}
          onPress={() => router.push(`/news/${encodeURIComponent(item.url)}`)}
          onBookmarkToggle={() => handleBookmark(item)}
        />
      )}
    />
  );
}
