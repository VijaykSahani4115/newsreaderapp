import { Article } from '../types/article';

const API_KEY = '6239e9baa0ce4523b6c864a22b83a424'; // Replace with actual key
const URL = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`;

export async function fetchNews(): Promise<Article[]> {
  try {
    const response = await fetch(URL);
    const json = await response.json();
    return json.articles || [];
  } catch (err) {
    console.error('News API Error:', err);
    return [];
  }
}
