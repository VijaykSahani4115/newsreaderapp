import { useFocusEffect, useRouter } from 'expo-router';
import { FlatList } from 'react-native';
import { useCallback, useState } from 'react';
import { Article } from '../../types/article';
import ArticleCard from '../../components/ArticleCard';
import { getBookmarks, toggleBookmark } from '../../lib/storage';

export default function BookmarksScreen() {
  const [bookmarks, setBookmarks] = useState<Article[]>([]);
  const router = useRouter();

  const loadBookmarks = useCallback(() => {
    getBookmarks().then(setBookmarks);
  }, []);

  useFocusEffect(loadBookmarks);

  const handleToggle = async (article: Article) => {
    await toggleBookmark(article);
    loadBookmarks();
  };

  return (
    <FlatList
      data={bookmarks}
      keyExtractor={(item) => item.url}
      renderItem={({ item }) => (
        <ArticleCard
          article={item}
          isBookmarked
          onPress={() => router.push(`/news/${encodeURIComponent(item.url)}`)}
          onBookmarkToggle={() => handleToggle(item)}
        />
      )}
    />
  );
}
