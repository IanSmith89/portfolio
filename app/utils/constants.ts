import type { Metadata } from 'next'

export enum ENVIRONMENT {
	production = 'production',
	preview = 'preview',
	development = 'development',
}

export const IS_PROD = process.env.VERCEL_ENV === ENVIRONMENT.production

export const RESUME_PDF_URL = '/resume.pdf'
export const RESUME_GDRIVE_URL = 'https://drive.google.com/file/d/1LKmlhusey6vC3NRcg_3iTnJ5NARl46lv/view'

export type NavRoute = {
	href: string
	title: string
	external?: boolean
}

export const NAV_ROUTES: NavRoute[] = [
	{
		href: '/',
		title: 'Home',
	},
	{
		href: '/projects',
		title: 'Work',
	},
	{
		href: '/process',
		title: 'Process',
	},
	{
		href: '/about',
		title: 'About Me',
	},
	{
		href: '/resume',
		title: 'Resume',
	},
]

export const SOCIAL_LINKS = [
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/ian-smith',
		display: 'linkedin.com/in/ian-smith',
	},
	{
		label: 'GitHub',
		href: 'https://github.com/IanSmith89',
		display: 'github.com/IanSmith89',
	},
	{
		label: 'Email',
		href: 'mailto:iansmith1026@gmail.com',
		display: 'iansmith1026@gmail.com',
	},
] as const

export const WEB_FORM_KEY = '5602ac20-bcd3-48da-bd9e-51ddde3b01df'

export const PROJECTS_URL = '/projects'

export const ORIGIN = IS_PROD
	? 'https://ianjsmith.com'
	: `${process.env.VERCEL_ENV === 'preview' ? 'https://' : 'http://'}${process.env.VERCEL_URL || 'localhost:3000'}`

const description =
	'Portfolio of Ian J. Smith, Staff Frontend and Design Engineer. Case studies spanning design systems, interactive web interfaces, accessibility, and frontend architecture.'
export const DEFAULT_TITLE = 'Ian J. Smith | Staff Frontend & Design Engineer'

export const METADATA: Metadata = {
	category: 'technology',
	creator: 'Ian J. Smith',
	description,
	keywords: [
		'Portfolio',
		'Staff Frontend Engineer',
		'Design Engineer',
		'Design Systems',
		'UX Engineering',
		'React',
		'Next.js',
		'TypeScript',
	],
	metadataBase: new URL(ORIGIN),
	openGraph: {
		description,
		locale: 'en_US',
		siteName: 'ianjsmith.com',
		title: DEFAULT_TITLE,
		type: 'website',
		url: ORIGIN,
	},
	referrer: 'origin-when-cross-origin',
	robots: {
		follow: IS_PROD,
		index: IS_PROD,
		noarchive: !IS_PROD,
		nocache: !IS_PROD,
	},
	title: {
		default: DEFAULT_TITLE,
		template: `%s | ${DEFAULT_TITLE}`,
	},
}
