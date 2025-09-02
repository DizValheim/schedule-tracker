import React from 'react';
import { Text, View } from 'react-native';
import { styles } from '../styles/ScheduleStyles';
import { DayScheduleProps } from '../types';
import { parseTime } from '../utils/time';
import ClassCard from './ClassCard';

const DaySchedule: React.FC<DayScheduleProps> = ({ day, classes, isToday, currentTime, colors }) => {
  if (!classes || classes.length === 0) {
    return (
      <View style={[styles.dayContainer, isToday && styles.todayContainer]}>
        <Text style={[styles.dayHeader, { color: isToday ? colors.primary : colors.text }]}>
          {day}
        </Text>
        <Text style={[styles.noClassText, { color: colors.secondaryText }]}>No classes scheduled. Enjoy your day!</Text>
      </View>
    );
  }

  return (
    <View style={[styles.dayContainer, isToday && styles.todayContainer]}>
      <Text style={[styles.dayHeader, { color: isToday ? colors.primary : colors.text }]}>
        {day}
      </Text>
      {classes.map((item, index) => {
        const [startTimeStr, endTimeStr] = item.time.split(' - ');
        if (!startTimeStr || !endTimeStr) return null;
        const startTime = parseTime(startTimeStr);
        const endTime = parseTime(endTimeStr);
        const isCurrent = isToday && currentTime >= startTime && currentTime < endTime;
        return <ClassCard key={index} item={item} isCurrent={isCurrent} colors={colors} />;
      })}
    </View>
  );
};

export default DaySchedule;
