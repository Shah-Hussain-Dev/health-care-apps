// components/DashboardCard.tsx

import { isTablet } from '@/utils/utils';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface DashboardCardProps {
  title: string;
  count: number;
  icon: any; // local image reference
  bgColor: string;
  filter?: string; // optional filter prop
}

export function DashboardCard({ title, count, icon, bgColor, filter }: DashboardCardProps) {
  const router = useRouter();
  const navigateTo = () => {
    router.push({
      pathname: '/appointments',
      params: { filterName: filter }
    });
  };
  return (
    <View style={[styles.card]}>
      <TouchableOpacity onPress={navigateTo}>
        <LinearGradient  colors={[ bgColor,"#fff"]} style={[styles.innerCard, { borderColor: bgColor }]}>
          <View style={styles.iconCircle}>
            <Image source={icon} style={styles.icon} />
          </View>
        <Text style={styles.count}>
          {count < 10 ? `${count}` : count}
        </Text>
        <Text style={styles.title}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    paddingHorizontal: 4,
  },
  innerCard: {
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 16,
    borderWidth:1
  },
  iconCircle: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  count: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  title: {
    fontSize: isTablet ? 16 : 12,
    fontWeight: '500',
    color: '#475569',
  },
});
