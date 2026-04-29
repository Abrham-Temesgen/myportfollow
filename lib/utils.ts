import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const CONTACT_INFO = {
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+251970393396',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'abrhamtemesgenyoseph@gmail.com',
  telegram: process.env.NEXT_PUBLIC_TELEGRAM_LINK || 'https://t.me/Tadese Temesgen'
} 