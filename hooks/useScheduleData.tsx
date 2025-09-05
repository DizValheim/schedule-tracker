import { scheduleData as initialSchedule, subjectDetails as initialSubjects } from '@/constants/ScheduleData';
import { Schedule, SubjectDetails } from '@/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

const SCHEDULE_KEY = 'user_schedule';
const SUBJECTS_KEY = 'user_subjects';
const SEMESTER_KEY = 'user_semester';
const SECTION_KEY = 'user_section';

export const useScheduleData = () => {
  const [schedule, setSchedule] = useState<Schedule>(initialSchedule);
  const [subjects, setSubjects] = useState<SubjectDetails>(initialSubjects);
  const [semester, setSemester] = useState<string>('7th');
  const [section, setSection] = useState<string>('2241036');
  const [isLoading, setIsLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const storedSchedule = await AsyncStorage.getItem(SCHEDULE_KEY);
      const storedSubjects = await AsyncStorage.getItem(SUBJECTS_KEY);
      const storedSemester = await AsyncStorage.getItem(SEMESTER_KEY);
      const storedSection = await AsyncStorage.getItem(SECTION_KEY);

      if (storedSchedule) setSchedule(JSON.parse(storedSchedule));
      if (storedSubjects) setSubjects(JSON.parse(storedSubjects));
      if (storedSemester) setSemester(storedSemester);
      if (storedSection) setSection(storedSection);

    } catch (error) {
      console.error("Failed to load data from storage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const saveData = async (key: string, value: any) => {
    try {
      const stringValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, stringValue);
    } catch (error) {
      console.error(`Failed to save ${key} to storage`, error);
    }
  };

  const updateSchedule = (newSchedule: Schedule) => {
    setSchedule(newSchedule);
    saveData(SCHEDULE_KEY, newSchedule);
  };

  const updateSubjects = (newSubjects: SubjectDetails) => {
    setSubjects(newSubjects);
    saveData(SUBJECTS_KEY, newSubjects);
  };
  
  const updateSemester = (newSemester: string) => {
    setSemester(newSemester);
    AsyncStorage.setItem(SEMESTER_KEY, newSemester);
  };

  const updateSection = (newSection: string) => {
    setSection(newSection);
    AsyncStorage.setItem(SECTION_KEY, newSection);
  };

  return { 
    schedule, 
    subjects, 
    semester, 
    section, 
    isLoading, 
    updateSchedule, 
    updateSubjects,
    updateSemester,
    updateSection,
    reload: loadData 
  };
};
