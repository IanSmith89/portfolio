import magicschoolLight from '@public/magicschool_light.png'
import magicschoolDark from '@public/magicschool_dark.png'
import tpcLight from '@public/tpc_light.png'
import tpcDark from '@public/tpc_dark.png'
import starbucksLight from '@public/starbucks_light.png'
import starbucksDark from '@public/starbucks_dark.png'
import microsoftLight from '@public/microsoft_light.png'
import microsoftDark from '@public/microsoft_dark.png'
import boeingLight from '@public/boeing_light.png'
import boeingDark from '@public/boeing_dark.png'
import highSeasLight from '@public/high-seas_light.png'
import highSeasDark from '@public/high-seas_dark.png'

export type CareerRole = {
	title: string
	period: string
	location: string
	highlights: string[]
}

export type CareerEntry = {
	company: string
	roles: CareerRole[]
}

export const CAREER_HISTORY: CareerEntry[] = [
	{
		company: 'MagicSchool AI',
		roles: [
			{
				title: 'Staff Software Engineer',
				period: 'Mar 2025 - Present',
				location: 'Denver, CO',
				highlights: [
					'Led the team overseeing the highest-used interfaces for AI chat and document editor features, generating 6.2M+ documents.',
					'Launched a design system with 95 components and ~96% adoption, migrating 40+ pages sitewide to ship dark mode.',
					'Secured WCAG VPAT compliance, managed 3 direct reports, and championed AI dev adoption via spec-driven agent workflows.',
				],
			},
		],
	},
	{
		company: 'Valtech',
		roles: [
			{
				title: 'Senior Software Engineer',
				period: 'Apr 2024 - Mar 2025',
				location: 'Denver, CO',
				highlights: [
					'Oversaw strategy and overhaul of major technology upgrades for a component library used by 50+ engineers across 6 teams.',
					'Architected a Figma plugin to generate color palettes and test accessibility.',
					'Modernized an enterprise application serving 5,000+ daily users.',
				],
			},
		],
	},
	{
		company: "The Pro's Closet",
		roles: [
			{
				title: 'Engineering Manager',
				period: 'Mar 2023 - Dec 2023',
				location: 'Louisville, CO',
				highlights: [
					'Mentored 2 direct reports in OKR goal-setting and career growth, securing compensation and title increases.',
					'Devised quarterly strategy contributing to $6M Series C funding.',
					'Initiated collaboration across 3 departments to increase efficiency and encourage self-service.',
				],
			},
			{
				title: 'Senior Frontend Engineer',
				period: 'Apr 2022 - Mar 2023',
				location: 'Louisville, CO',
				highlights: [
					'Led a 3-month implementation of rebranding an e-commerce site with 100k+ daily users generating $40M in yearly revenue.',
					'Negotiated 6-figure contracts and integrated third-party SaaS providers for search performance, analytics, and personalization.',
					'Launched a component library with 50+ elements, reducing repeated code by 20% and raising Lighthouse accessibility and performance scores to 90+.',
				],
			},
		],
	},
	{
		company: 'Starbucks',
		roles: [
			{
				title: 'Senior Application Developer',
				period: 'Jul 2019 - Apr 2022',
				location: 'Seattle, WA',
				highlights: [
					'Introduced a data-driven component library integrated with 15+ internal applications across HR, finance, store operations, and legal.',
					'Coordinated collaboration across 5 departments through weekly code reviews, design critiques, and learning sessions.',
					'Conceived a public health app used by 1M weekly users to find vaccine locations during the onset of the COVID-19 pandemic.',
				],
			},
		],
	},
	{
		company: 'Microsoft',
		roles: [
			{
				title: 'UX Engineer (Contract)',
				period: 'May 2019 - Jul 2019',
				location: 'Redmond, WA',
				highlights: [
					'Created early interfaces for the Project xCloud mobile gaming app.',
					'Collaborated closely with design and product teams to implement performant 60fps animations.',
					'Consumed standardized REST APIs and backend systems.',
				],
			},
		],
	},
	{
		company: 'Collinear Group',
		roles: [
			{
				title: 'UX Engineer',
				period: 'Dec 2018 - May 2019',
				location: 'Renton, WA',
				highlights: [
					'Immersed in the Boeing Next Gen Data Systems team to design and develop a modernized application for flight-test engineers.',
					'Conducted user research and usability testing to iterate on optimized solutions for complex safety tasks.',
					'Simplified legacy information architecture for a clearer, more intuitive user experience.',
				],
			},
		],
	},
	{
		company: 'High Seas Consulting',
		roles: [
			{
				title: 'Software Developer',
				period: 'Sep 2016 - Oct 2018',
				location: 'Seattle, WA',
				highlights: [
					'Implemented interactive maps, animations, and architecture for a luxury real estate website, contributing to a $19M company sale.',
					'Developed custom real estate software to streamline data management across a $2.3B property portfolio.',
					'Designed an inventory management system to optimize workflows for maintaining 100k+ products in a biotechnology lab.',
				],
			},
		],
	},
]

export const EDUCATION = [
	{
		institution: 'Colorado State University',
		credential: 'BFA - Graphic Design',
		period: 'Aug 2009 - May 2013',
		location: 'Fort Collins, CO',
		type: 'Degree',
	},
] as const

export const CERTIFICATES = [
	{
		institution: 'School of Visual Concepts',
		credential: 'User Experience Design',
		period: 'Jan 2018 - Jan 2019',
		location: 'Seattle, WA',
	},
	{
		institution: 'Galvanize',
		credential: 'Full Stack Web Development',
		period: 'Oct 2015 - Apr 2016',
		location: 'Fort Collins, CO',
	},
] as const

export const RESUME_SKILLS = [
	{
		category: 'Engineering',
		items: [
			'TypeScript / React',
			'Next.js',
			'Vercel AI SDK',
			'AI Agents',
			'Agent harnesses',
			'Spec-driven development',
			'Tailwind',
			'shadcn',
			'Radix UI',
			'Storybook',
			'Git',
			'Node.js',
			'Playwright',
			'Vitest',
			'API Design',
			'Accessibility',
			'Internationalization',
		],
	},
	{
		category: 'Design',
		items: [
			'UX/UI Design',
			'Prototyping',
			'Information Architecture',
			'User Flows',
			'Interaction Design',
			'Wireframing',
			'Figma',
			'Photoshop / Illustrator',
			'Visual Design',
			'Identity & Branding',
			'UX Research',
			'Presentation Design',
			'Asset Management',
		],
	},
	{
		category: 'Leadership',
		items: [
			'Peer Mentoring',
			'Strategic Planning',
			'Cross-team Collaboration',
			'Goal-setting',
			'Personal Growth',
			'Public Speaking',
			'Deadline & Project Management',
			'Vendor Partnerships',
			'Interpersonal Communication',
		],
	},
] as const

export const COMPANY_LOGOS = [
	{
		name: 'MagicSchool AI',
		href: 'https://www.magicschool.ai',
		light: magicschoolLight,
		dark: magicschoolDark,
	},
	{
		name: "The Pro's Closet",
		href: 'https://www.theproscloset.com',
		light: tpcLight,
		dark: tpcDark,
	},
	{
		name: 'Starbucks',
		href: 'https://www.starbucks.com',
		light: starbucksLight,
		dark: starbucksDark,
	},
	{
		name: 'Microsoft',
		href: 'https://www.microsoft.com',
		light: microsoftLight,
		dark: microsoftDark,
	},
	{
		name: 'Boeing',
		href: 'https://www.boeing.com',
		light: boeingLight,
		dark: boeingDark,
	},
	{
		name: 'High Seas',
		href: 'https://highseas.com',
		light: highSeasLight,
		dark: highSeasDark,
	},
] as const
