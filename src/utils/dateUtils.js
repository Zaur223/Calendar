import {
  format,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  addDays,
  addWeeks,
  addMonths,
  subWeeks,
  subMonths,
  subDays,
  isSameDay,
  isSameMonth,
  isToday,
  differenceInCalendarDays,
  parseISO,
  getHours,
  getMinutes,
} from 'date-fns'
import { tr } from 'date-fns/locale'

export const CATEGORY_COLORS = {
  'product-design': '#4CAF88',
  'software-engineering': '#5B8DEF',
  'user-research': '#9B6DFF',
  'marketing': '#FF6B6B',
}

export const CATEGORY_LABELS = {
  'product-design': 'Product Design',
  'software-engineering': 'Software Engineering',
  'user-research': 'User Research',
  'marketing': 'Marketing',
}

export const CATEGORY_BG = {
  'product-design': '#e8f7f1',
  'software-engineering': '#e8f0fd',
  'user-research': '#f0eaff',
  'marketing': '#ffeaea',
}

export const HOURS = Array.from({ length: 13 }, (_, i) => i + 8) // 08 to 20

export function getWeekDays(date) {
  const start = startOfWeek(date, { weekStartsOn: 1 })
  return Array.from({ length: 7 }, (_, i) => addDays(start, i))
}

export function getMonthGrid(date) {
  const monthStart = startOfMonth(date)
  const monthEnd = endOfMonth(date)
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 })
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })
  return eachDayOfInterval({ start: gridStart, end: gridEnd })
}

export function getMiniCalendarDays(date) {
  return getMonthGrid(date)
}

export function formatMonthYear(date) {
  return format(date, 'MMMM yyyy', { locale: tr })
}

export function formatDayHeader(date) {
  return {
    day: format(date, 'EEE', { locale: tr }),
    num: format(date, 'd'),
  }
}

export function formatDate(date) {
  return format(date, 'yyyy-MM-dd')
}

export function formatDisplayDate(date) {
  return format(date, 'd MMMM yyyy', { locale: tr })
}

export function parseDate(str) {
  return parseISO(str)
}

export function isSameDayCheck(a, b) {
  return isSameDay(a, b)
}

export function isSameMonthCheck(a, b) {
  return isSameMonth(a, b)
}

export function isTodayCheck(date) {
  return isToday(date)
}

export function daysUntil(dateStr) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = parseISO(dateStr)
  return differenceInCalendarDays(target, today)
}

export function timeToMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number)
  return h * 60 + m
}

export function minutesToPercent(minutes, startHour = 8, totalHours = 13) {
  const startMin = startHour * 60
  const totalMin = totalHours * 60
  return ((minutes - startMin) / totalMin) * 100
}

export function getEventStyle(event, startHour = 8, totalHours = 13) {
  const startMin = timeToMinutes(event.startTime)
  const endMin = timeToMinutes(event.endTime)
  const totalMin = totalHours * 60
  const offsetMin = startHour * 60

  const top = ((startMin - offsetMin) / totalMin) * 100
  const height = ((endMin - startMin) / totalMin) * 100

  return {
    top: `${Math.max(0, top)}%`,
    height: `${Math.max(1.5, height)}%`,
  }
}

export function navigateWeek(date, dir) {
  return dir === 1 ? addWeeks(date, 1) : subWeeks(date, 1)
}

export function navigateMonth(date, dir) {
  return dir === 1 ? addMonths(date, 1) : subMonths(date, 1)
}

export function navigateDay(date, dir) {
  return dir === 1 ? addDays(date, 1) : subDays(date, 1)
}

export function formatWeekRange(date) {
  const start = startOfWeek(date, { weekStartsOn: 1 })
  const end = endOfWeek(date, { weekStartsOn: 1 })
  if (isSameMonth(start, end)) {
    return `${format(start, 'd')} - ${format(end, 'd MMMM yyyy', { locale: tr })}`
  }
  return `${format(start, 'd MMM', { locale: tr })} - ${format(end, 'd MMM yyyy', { locale: tr })}`
}

export function formatMonthLabel(date) {
  return format(date, 'MMMM yyyy', { locale: tr })
}

export function formatDayLabel(date) {
  return format(date, 'd MMMM yyyy, EEEE', { locale: tr })
}

export { isSameDay, isSameMonth, isToday, addMonths, subMonths, addDays, subDays }
