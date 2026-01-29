export type AttendanceDay = {
  date: number;
  status?: 'PRESENT' | 'LATE' | 'ABSENT' | 'HALF_DAY' | 'WEEKEND';
};

export const attendanceCalendar: AttendanceDay[] = [
  { date: 1, status: 'ABSENT' },
  { date: 2, status: 'LATE' },
  { date: 3, status: 'PRESENT' },
  { date: 4, status: 'WEEKEND' },
  { date: 5, status: 'HALF_DAY' },
  { date: 6, status: 'PRESENT' },
  { date: 7, status: 'PRESENT' },
  { date: 8, status: 'LATE' },
  { date: 9, status: 'HALF_DAY' },
  { date: 10, status: 'PRESENT' },
  { date: 15, status: 'ABSENT' },
  { date: 16, status: 'LATE' },
  { date: 17, status: 'LATE' },
];
