import { useFocusEffect } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  LayoutAnimation,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  UIManager,
  useColorScheme,
  View,
} from 'react-native';
import { Colors } from '../constants/Colors';

// Note the updated import paths
import DaySchedule from '../components/DaySchedule';
import { useScheduleData } from '../hooks/useScheduleData';
import { styles } from '../styles/ScheduleStyles';
import { getCurrentTimeValue, getDayOfWeek } from '../utils/time';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function ScheduleScreen() {
  const [now, setNow] = useState(new Date());
  const { schedule, semester, section, isLoading, reload } = useScheduleData();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const today = getDayOfWeek(now);
  const currentTime = getCurrentTimeValue(now);
  
  // This hook re-fetches data whenever you navigate back to this screen
  useFocusEffect(
    React.useCallback(() => {
      reload();
    }, [])
  );
  
  useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background, justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
      {/* The header is now provided by the _layout.tsx file */}
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={reload} tintColor={colors.primary} />}
      >
        <View style={styles.headerContainer}>
            {/* We add this subtitle here since the title is in the header now */}
            <Text style={[styles.subtitle, { color: colors.secondaryText }]}>{semester} Semester - Section {section}</Text>
        </View>
        {Object.entries(schedule).map(([day, classes]) => (
          <DaySchedule
            key={day}
            day={day}
            classes={classes}
            isToday={day === today}
            currentTime={currentTime}
            colors={colors}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
