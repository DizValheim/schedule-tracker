import React from 'react';
import { Text, View } from 'react-native';
import { subjectDetails } from '../constants/ScheduleData';
import { styles } from '../styles/ScheduleStyles';
import { ClassCardProps } from '../types';

const ClassCard: React.FC<ClassCardProps> = ({ item, isCurrent, colors }) => {
    const isLab = item.type === 'lab';
    return (
        <View
            style={[
                styles.classCard,
                {
                    backgroundColor: isLab ? colors.lab : colors.card,
                    borderColor: isLab ? colors.labBorder : colors.cardBorder,
                },
                isCurrent && {
                    backgroundColor: colors.primary,
                    borderColor: colors.primary,
                    shadowColor: colors.primary,
                    shadowOpacity: 0.4,
                    shadowRadius: 10,
                    elevation: 8,
                },
            ]}
        >
            <View style={styles.timeContainer}>
                <Text style={[styles.timeText, { color: isCurrent ? '#fff' : colors.secondaryText }]}>
                    {item.time}
                </Text>
            </View>
            <View style={styles.detailsContainer}>
                <Text style={[styles.subjectText, { color: isCurrent ? '#fff' : colors.text }]}>
                    {item.subject}
                </Text>
                <Text style={[styles.subjectFullName, { color: isCurrent ? '#fff' : colors.secondaryText }]} numberOfLines={1}>
                    {subjectDetails[item.subject] || 'Unknown Subject'}
                </Text>
                <Text style={[styles.roomText, { color: isCurrent ? '#fff' : (isLab ? colors.labText : colors.secondaryText) }]}>
                    {isLab ? 'Lab' : 'Class'} in {item.room}
                </Text>
            </View>
        </View>
    );
};

export default ClassCard;
