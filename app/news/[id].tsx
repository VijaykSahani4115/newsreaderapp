import { useLocalSearchParams, Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, Image, ActivityIndicator, SafeAreaView } from 'react-native';
import { fetchNews } from '../../lib/api';
import { Article } from '../../types/article';

export default function ArticleDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);

  useEffect(() => {
    fetchNews().then((data) => {
      const found = data.find((a) => a.url === decodeURIComponent(id));
      setArticle(found ?? null);
    });
  }, [id]);

  return article ? (
    <SafeAreaView>
      <Stack.Screen options={{ title: article.title,headerShown:true }} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {article.urlToImage && (
          <Image source={{ uri: article.urlToImage }} style={{ height: 200, borderRadius: 10 }} />
        )}
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginVertical: 10 }}>
          {article.title}
        </Text>
        <Text>{article.content || article.description}</Text>
      </ScrollView>
    </SafeAreaView>
  ) : (
    <ActivityIndicator size="large" />
  );
}
