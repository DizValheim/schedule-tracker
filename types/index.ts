export interface ClassItem {
  time: string;
  subject: string;
  room: string;
  type?: 'lab';
}

export type Schedule = {
  [key: string]: ClassItem[];
};

export type SubjectDetails = {
  [key: string]: string;
};

export interface ClassCardProps {
  item: ClassItem;
  isCurrent: boolean;
  colors: Record<string, any>;
}

export interface DayScheduleProps {
  day: string;
  classes: ClassItem[];
  isToday: boolean;
  currentTime: number;
  colors: Record<string, any>;
}
