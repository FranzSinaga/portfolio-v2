import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 1 to 20 January, by the clock and time zone of the visitor's own device
export const isNewYearSeason = () => {
  const now = new Date()
  return now.getMonth() === 0 && now.getDate() <= 20
}
