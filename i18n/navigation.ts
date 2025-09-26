// /i18n/navigation.ts
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

// สร้าง wrappers ที่รู้เรื่อง locale
export const { Link, useRouter, usePathname, redirect, permanentRedirect } =
	createNavigation(routing);