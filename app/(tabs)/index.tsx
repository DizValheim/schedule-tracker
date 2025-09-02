import DaySchedule from "@/components/DaySchedule";
import { Colors } from "@/constants/Colors";
import { scheduleData } from "@/constants/ScheduleData";
import { styles } from "@/styles/ScheduleStyles";
import { getCurrentTimeValue, getDayOfWeek } from "@/utils/time";
import React, { useEffect, useRef, useState } from "react";
import {
  LayoutAnimation,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  UIManager,
  useColorScheme,
  View,
} from "react-native";

// Enable LayoutAnimation on Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// --- MAIN APP SCREEN ---
export default function ScheduleScreen() {
  const [now, setNow] = useState(new Date());
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const today = getDayOfWeek(now);
  const currentTime = getCurrentTimeValue(now);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    // This effect runs once on mount to apply a smooth animation
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, []);

  useEffect(() => {
    // This updates the time every minute to keep the highlighting accurate
    const timer = setInterval(() => {
      setNow(new Date());
    }, 60000); // 60 seconds
    return () => clearInterval(timer);
  }, []);

  const onLayout = () => {
    // TODO: add logic here to scroll to today's schedule on initial load
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <StatusBar
        barStyle={colorScheme === "dark" ? "light-content" : "dark-content"}
      />
      <View style={styles.headerContainer}>
        <Text style={[styles.title, { color: colors.text }]}>
          Class Schedule
        </Text>
        <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
          7th Semester - Section 2241036
        </Text>
      </View>
      <ScrollView
        ref={scrollViewRef}
        onLayout={onLayout}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        {Object.entries(scheduleData).map(([day, classes]) => (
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
