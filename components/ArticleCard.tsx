import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Article } from '../types/article';

interface Props {
  article: Article;
  isBookmarked: boolean;
  onPress: () => void;
  onBookmarkToggle: () => void;
}

export default function ArticleCard({ article, isBookmarked, onPress, onBookmarkToggle }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {article.urlToImage && <Image source={{ uri: article.urlToImage }} style={styles.image} />}
      <View style={styles.info}>
        <Text style={styles.title}>{article.title}</Text>
        <Text numberOfLines={2}>{article.description}</Text>
        <TouchableOpacity onPress={onBookmarkToggle}>
          <Ionicons
            name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
            size={22}
            style={{ marginTop: 4 }}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    margin: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
});
