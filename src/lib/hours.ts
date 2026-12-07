import { CLINIC_HOURS, DayKey, DaySchedule } from '../data/site';

export interface LiveClinicStatus {
  isOpenNow: boolean;
  headlineStatus: string;
  todayLabel: string;
  todaySchedule: DaySchedule;
}

const DAY_INDEX_TO_KEY: DayKey[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

/**
 * Returns current date/time parts in Asia/Kolkata (IST) so status is accurate
 * for Agra patients regardless of browser timezone.
 */
function getIstNowParts(referenceDate: Date = new Date()): {
  dayIndex: number;
  minutesSinceMidnight: number;
} {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(referenceDate);
    const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '12';
    const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';

    const weekdayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const dayIndex = weekdayMap[weekdayStr] ?? referenceDate.getDay();
    const hours = Number(hourStr) === 24 ? 0 : Number(hourStr);
    const minutes = Number(minuteStr);
    return { dayIndex, minutesSinceMidnight: hours * 60 + minutes };
  } catch {
    return {
      dayIndex: referenceDate.getDay(),
      minutesSinceMidnight: referenceDate.getHours() * 60 + referenceDate.getMinutes(),
    };
  }
}

export function getScheduleForDayIndex(dayIndex: number): DaySchedule {
  const key = DAY_INDEX_TO_KEY[dayIndex] ?? 'monday';
  return CLINIC_HOURS.find((d) => d.key === key) ?? CLINIC_HOURS[0];
}

export function getLiveClinicStatus(referenceDate: Date = new Date()): LiveClinicStatus {
  const { dayIndex, minutesSinceMidnight } = getIstNowParts(referenceDate);
  const todaySchedule = getScheduleForDayIndex(dayIndex);
  const todayLabel = todaySchedule.shifts.map((s) => s.label).join(' & ');

  const sortedShifts = [...todaySchedule.shifts].sort(
    (a, b) => parseTimeToMinutes(a.start) - parseTimeToMinutes(b.start)
  );

  // Check if currently within any shift
  for (const shift of sortedShifts) {
    const startMin = parseTimeToMinutes(shift.start);
    const endMin = parseTimeToMinutes(shift.end);
    if (minutesSinceMidnight >= startMin && minutesSinceMidnight < endMin) {
      const endDisplay = shift.label.split('–')[1]?.trim() ?? shift.end;
      return {
        isOpenNow: true,
        headlineStatus: `Open now until ${endDisplay}`,
        todayLabel,
        todaySchedule,
      };
    }
  }

  // Check if a shift starts later today
  for (const shift of sortedShifts) {
    const startMin = parseTimeToMinutes(shift.start);
    if (minutesSinceMidnight < startMin) {
      const startDisplay = shift.label.split('–')[0]?.trim() ?? shift.start;
      const isSecondShiftBreak =
        sortedShifts.length > 1 && startMin === parseTimeToMinutes(sortedShifts[1].start);
      return {
        isOpenNow: false,
        headlineStatus: isSecondShiftBreak
          ? `Reopens at ${startDisplay}`
          : `Opens today at ${startDisplay}`,
        todayLabel,
        todaySchedule,
      };
    }
  }

  // All shifts for today have ended — check tomorrow (Tue/Sun have no evening shift so this triggers after 4:30 PM)
  const tomorrowSchedule = getScheduleForDayIndex((dayIndex + 1) % 7);
  const tomorrowFirstStart = tomorrowSchedule.shifts[0]?.label.split('–')[0]?.trim() ?? '12:00 PM';

  return {
    isOpenNow: false,
    headlineStatus: `Opens tomorrow at ${tomorrowFirstStart}`,
    todayLabel,
    todaySchedule,
  };
}

export interface TimeSlotOption {
  id: string;
  label: string;
  shiftType: 'afternoon' | 'evening';
  enabled: boolean;
  reason?: string;
}

export function getBookingSlotsForDate(dateString: string): {
  dayName: string;
  isEveningClosedDay: boolean;
  slots: TimeSlotOption[];
} {
  let dayIndex = new Date().getDay();
  if (dateString) {
    const [y, m, d] = dateString.split('-').map(Number);
    if (y && m && d) {
      dayIndex = new Date(y, m - 1, d).getDay();
    }
  }

  const schedule = getScheduleForDayIndex(dayIndex);
  const hasEveningShift = schedule.shifts.length > 1;

  const slots: TimeSlotOption[] = [
    {
      id: 'afternoon-early',
      label: '12:00 PM – 2:00 PM',
      shiftType: 'afternoon',
      enabled: true,
    },
    {
      id: 'afternoon-late',
      label: '2:00 PM – 4:30 PM',
      shiftType: 'afternoon',
      enabled: true,
    },
    {
      id: 'evening-early',
      label: '6:00 PM – 7:30 PM',
      shiftType: 'evening',
      enabled: hasEveningShift,
      reason: hasEveningShift ? undefined : 'Evening closed on Tuesday & Sunday',
    },
    {
      id: 'evening-late',
      label: '7:30 PM – 9:00 PM',
      shiftType: 'evening',
      enabled: hasEveningShift,
      reason: hasEveningShift ? undefined : 'Evening closed on Tuesday & Sunday',
    },
  ];

  return {
    dayName: schedule.dayName,
    isEveningClosedDay: !hasEveningShift,
    slots,
  };
}

export function getTodayIsoDateIst(): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    return formatter.format(new Date());
  } catch {
    return new Date().toISOString().split('T')[0];
  }
}
