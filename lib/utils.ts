import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(date: string | Date): string {
  return new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const target = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - target.getTime()) / 1000);

  if (diffInSeconds < 0) {
    const absDiff = Math.abs(diffInSeconds);
    if (absDiff < 3600) return `in ${Math.floor(absDiff / 60)}m`;
    if (absDiff < 86400) return `in ${Math.floor(absDiff / 3600)}h`;
    if (absDiff < 604800) return `in ${Math.floor(absDiff / 86400)}d`;
    return formatDate(date);
  }

  if (diffInSeconds < 60) return "just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800)
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  if (diffInSeconds < 2592000)
    return `${Math.floor(diffInSeconds / 604800)}w ago`;
  return formatDate(date);
}

export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatSalaryRange(
  min?: number,
  max?: number,
  currency = "USD"
): string {
  if (!min && !max) return "Not specified";
  if (min && max)
    return `${formatCurrency(min, currency)} - ${formatCurrency(
      max,
      currency
    )}`;
  if (min) return `${formatCurrency(min, currency)}+`;
  if (max) return `Up to ${formatCurrency(max, currency)}`;
  return "Not specified";
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    APPLIED: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    SCREENING:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    INTERVIEW:
      "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    OFFER: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    REJECTED: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    ACCEPTED:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    DECLINED: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
    WITHDRAWN:
      "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}

export function getResponseStatusColor(status: string): string {
  const colors: Record<string, string> = {
    NO_RESPONSE:
      "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
    RESPONSE_RECEIVED:
      "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
    AWAITING_RESPONSE:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  };
  return colors[status] || "bg-gray-100 text-gray-600";
}

export function getPriorityColor(priority: string): string {
  const colors: Record<string, string> = {
    LOW: "text-gray-500",
    MEDIUM: "text-blue-500",
    HIGH: "text-orange-500",
    URGENT: "text-red-500",
  };
  return colors[priority] || "text-gray-500";
}

export function getAppliedViaIcon(via: string): string {
  const icons: Record<string, string> = {
    LINKEDIN: "💼",
    INDEED: "🔍",
    COMPANY_WEBSITE: "🌐",
    REFERRAL: "👥",
    RECRUITER: "📞",
    JOB_BOARD: "📋",
    CAREER_FAIR: "🎪",
    OTHER: "📝",
  };
  return icons[via] || "📝";
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
}

export function isOverdue(date: string | Date): boolean {
  return new Date(date) < new Date();
}

export function getDaysDifference(
  date1: string | Date,
  date2: string | Date
): number {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function getWeekNumber(date: Date): number {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce((result, item) => {
    const keyValue = String(item[key]);
    (result[keyValue] = result[keyValue] || []).push(item);
    return result;
  }, {} as Record<string, T[]>);
}
