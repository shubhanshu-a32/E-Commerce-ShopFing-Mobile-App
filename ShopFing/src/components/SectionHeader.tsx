import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../utils/theme';

interface Props {
  title: string;
  onSeeAll?: () => void;
}

export const SectionHeader: React.FC<Props> = ({ title, onSeeAll }) => (
  <View style={styles.row}>
    <Text style={styles.title}>{title}</Text>
    {onSeeAll && (
      <Pressable onPress={onSeeAll}>
        <Text style={styles.link}>See all</Text>
      </Pressable>
    )}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 10
  },
  title: { fontSize: 18, fontWeight: '800', color: colors.text },
  link: { fontSize: 13.5, fontWeight: '700', color: colors.primary }
});
