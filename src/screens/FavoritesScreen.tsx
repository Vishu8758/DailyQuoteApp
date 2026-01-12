import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, SafeAreaView, Text, TouchableOpacity, Share } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Quote } from '../data/quotes';
import { theme } from '../components/Theme';
import { getFavorites, toggleFavorite } from '../utils/storage';
import { QuoteCard } from '../components/QuoteCard';
import { EmptyState } from '../components/EmptyState';
import Icon from 'react-native-vector-icons/Ionicons';

export const FavoritesScreen: React.FC = () => {
  const [favorites, setFavorites] = useState<Quote[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const loadFavorites = async () => {
    const loadedFavorites = await getFavorites();
    setFavorites(loadedFavorites);
  };

  const handleRemoveFavorite = async (quote: Quote) => {
    const updatedFavorites = await toggleFavorite(quote);
    setFavorites(updatedFavorites);
  };

  const handleShare = async (quote: Quote) => {
    try {
      await Share.share({
        message: `"${quote.text}" — ${quote.author}`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const renderItem = ({ item }: { item: Quote }) => (
    <View style={styles.itemContainer}>
      <View style={styles.quoteContent}>
        <Text style={styles.quoteText} numberOfLines={3}>"{item.text}"</Text>
        <Text style={styles.authorText}>— {item.author}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => handleShare(item)} style={styles.actionButton}>
          <Icon name="share-outline" size={24} color={theme.colors.text.secondary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleRemoveFavorite(item)} style={styles.actionButton}>
          <Icon name="heart" size={24} color={theme.colors.accent} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Favorites</Text>
      {favorites.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: theme.colors.text.primary,
    paddingHorizontal: theme.spacing.m,
    paddingTop: theme.spacing.m,
    paddingBottom: theme.spacing.s,
    fontFamily: 'System', // Consistent with theme
  },
  listContent: {
    padding: theme.spacing.m,
  },
  itemContainer: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.m,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...theme.shadows.card,
    shadowOpacity: 0.05, // Slightly lighter shadow for list items
  },
  quoteContent: {
    flex: 1,
    paddingRight: theme.spacing.s,
  },
  quoteText: {
    fontSize: 16,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
    fontStyle: 'italic',
  },
  authorText: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: 60,
  },
  actionButton: {
    padding: 4,
  },
});
