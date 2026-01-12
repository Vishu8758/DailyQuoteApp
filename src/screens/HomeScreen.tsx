import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, Share, StatusBar, SafeAreaView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { QuoteCard } from '../components/QuoteCard';
import { quotes, Quote } from '../data/quotes';
import { theme } from '../components/Theme';
import { getFavorites, toggleFavorite } from '../utils/storage';

export const HomeScreen: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState<Quote>(quotes[0]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favorites, setFavorites] = useState<Quote[]>([]);

  // Load favorites when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const loadFavorites = async () => {
    const loadedFavorites = await getFavorites();
    setFavorites(loadedFavorites);
    checkIfFavorite(currentQuote, loadedFavorites);
  };

  const checkIfFavorite = (quote: Quote, currentFavorites: Quote[]) => {
    const isFav = currentFavorites.some((q) => q.id === quote.id);
    setIsFavorite(isFav);
  };

  const generateNewQuote = () => {
    let newQuote;
    do {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      newQuote = quotes[randomIndex];
    } while (newQuote.id === currentQuote.id && quotes.length > 1);
    
    setCurrentQuote(newQuote);
    checkIfFavorite(newQuote, favorites);
  };

  const handleFavorite = async () => {
    const updatedFavorites = await toggleFavorite(currentQuote);
    setFavorites(updatedFavorites);
    setIsFavorite(!isFavorite);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `"${currentQuote.text}" — ${currentQuote.author}`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  // Initial random quote
  useEffect(() => {
    generateNewQuote();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      <View style={styles.content}>
        <QuoteCard
          quote={currentQuote}
          isFavorite={isFavorite}
          onFavorite={handleFavorite}
          onShare={handleShare}
          onNewQuote={generateNewQuote}
          showNewQuoteAction={true}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
