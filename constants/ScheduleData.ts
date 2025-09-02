import { Schedule, SubjectDetails } from '../types';

export const scheduleData: Schedule = {
    MONDAY: [
        { time: '2:00PM - 3:00PM', subject: 'PRPWA', room: 'E-306', type: 'lab' },
        { time: '3:00PM - 4:00PM', subject: 'MTES', room: 'E-551' },
        { time: '4:00PM - 5:00PM', subject: 'DLUP', room: 'E-551' },
    ],
    TUESDAY: [
        { time: '2:00PM - 3:00PM', subject: 'DLUP', room: 'E-551' },
        { time: '3:00PM - 4:00PM', subject: 'MTES', room: 'E-551' },
        { time: '4:00PM - 5:00PM', subject: 'PRPWA', room: 'E-306', type: 'lab' },
    ],
    WEDNESDAY: [
        { time: '2:00PM - 3:00PM', subject: 'PRPWA', room: 'E-306', type: 'lab' },
        { time: '3:00PM - 5:00PM', subject: 'SEA', room: 'E-551' },
    ],
    THURSDAY: [
        { time: '8:00AM - 10:00AM', subject: 'DMPA', room: 'E-551' },
        { time: '10:00AM - 11:00AM', subject: 'MTES', room: 'E-551' },
        { time: '11:00AM - 1:00PM', subject: 'SEA', room: 'E-551' },
    ],
    FRIDAY: [
        { time: '8:00AM - 10:00AM', subject: 'DLUP', room: 'E-551' },
        { time: '11:00AM - 1:00PM', subject: 'LLM', room: 'E-551' },
    ],
    SATURDAY: [
        { time: '8:00AM - 10:00AM', subject: 'LLM', room: 'E-551' },
        { time: '10:00AM - 11:00AM', subject: 'MTES', room: 'E-551' },
        { time: '11:00AM - 1:00PM', subject: 'DMPA', room: 'E-551' },
    ],
    SUNDAY: [],
};

export const subjectDetails: SubjectDetails = {
  'CSE 4571': 'Practical Robotics Projects with Arduino',
  'CHM 2049': 'Management Topics in Environmental Studies',
  'CSE 4557': 'Large Language Models',
  'CSE 4685': 'Deep Learning using Python',
  'CSE 4658': 'Software Engineering Approach',
  'CSE 4859': 'Data Mining and Predictive Analytics',
  PRPWA: 'Practical Robotics Projects with Arduino',
  MTES: 'Management Topics in Environmental Studies',
  DLUP: 'Deep Learning using Python',
  SEA: 'Software Engineering Approach',
  DMPA: 'Data Mining and Predictive Analytics',
  LLM: 'Large Language Models',
};
