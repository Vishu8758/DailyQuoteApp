import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { theme } from './Theme';
import Icon from 'react-native-vector-icons/Ionicons';
import { Quote } from '../data/quotes';

const { width } = Dimensions.get('window');

interface QuoteCardProps {
  quote: Quote;
  isFavorite: boolean;
  onFavorite: () => void;
  onShare: () => void;
  onNewQuote?: () => void;
  showNewQuoteAction?: boolean;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({
  quote,
  isFavorite,
  onFavorite,
  onShare,
  onNewQuote,
  showNewQuoteAction = false,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.quoteContainer}>
          <Text style={styles.quoteText}>“{quote.text}”</Text>
          <Text style={styles.authorText}>— {quote.author}</Text>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={onFavorite}
            activeOpacity={0.7}
          >
            <Icon 
              name={isFavorite ? 'heart' : 'heart-outline'} 
              size={28} 
              color={isFavorite ? theme.colors.accent : theme.colors.text.primary} 
            />
          </TouchableOpacity>

          {showNewQuoteAction && onNewQuote && (
            <TouchableOpacity 
              style={[styles.actionButton, styles.mainActionButton]} 
              onPress={onNewQuote}
              activeOpacity={0.7}
            >
              <Icon name="refresh" size={32} color={theme.colors.text.primary} />
            </TouchableOpacity>
          )}

          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={onShare}
            activeOpacity={0.7}
          >
            <Icon name="share-outline" size={28} color={theme.colors.text.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.m,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.xl,
    width: width * 0.85,
    minHeight: width * 0.9, // Square-ish aspect ratio
    alignItems: 'center',
    justifyContent: 'space-between',
    ...theme.shadows.card,
  },
  quoteContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.l,
  },
  quoteText: {
    ...theme.typography.quote,
    textAlign: 'center',
    marginBottom: theme.spacing.m,
    lineHeight: 36,
  },
  authorText: {
    ...theme.typography.author,
    textAlign: 'center',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    alignItems: 'center',
    marginTop: theme.spacing.m,
  },
  actionButton: {
    padding: theme.spacing.s,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainActionButton: {
    backgroundColor: theme.colors.background,
    borderRadius: 50,
    padding: theme.spacing.m,
  },
});
