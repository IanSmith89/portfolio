import type { Metadata } from 'next'
import EditorialSection, { EditorialGrid } from '@/lib/EditorialSection'
import SolidBlob from '@/lib/SolidBlob'
import Button from '@/lib/Button'
import SlashDivider from '@/lib/SlashDivider'
import ProcessWorkflow from '@/components/ProcessWorkflow'

export const metadata: Metadata = {
	title: 'Process',
	description:
		'Design-to-engineering workflow, technical stack, prototyping approach, and accessibility philosophy of Ian J. Smith.',
}

const STACK_GROUPS = [
	{
		category: 'Frontend Architecture',
		items: ['React & React Server Components', 'Next.js (App Router)', 'TypeScript', 'Modern CSS & Tailwind CSS', 'State Management'],
	},
	{
		category: 'Design Systems & UI',
		items: ['Accessible Component Libraries', 'Semantic Design Tokens', 'Storybook & Documentation', 'Figma to Production Code', 'Motion & Micro-interactions'],
	},
	{
		category: 'Integration & Full-SDLC',
		items: ['REST & GraphQL APIs', 'AI & Rich Editor Workflows', 'CI/CD & Preview Pipelines', 'Core Web Vitals & Caching', 'Release Observability'],
	},
	{
		category: 'Accessibility & Quality',
		items: ['WCAG 2.1 / 2.2 AA+', 'Keyboard & Screen Reader Flows', 'Semantic HTML & ARIA', 'Unit & Integration Testing', 'Cross-Browser & Mobile QA'],
	},
]

const PRINCIPLES = [
	{
		number: '01',
		title: 'Prototype in the real medium',
		body: 'Static mockups are a great starting point, but real clarity comes from feeling an interface in the browser. Building rough interactive prototypes early uncovers layout, latency, and state edge cases before teams invest heavily in the wrong direction.',
	},
	{
		number: '02',
		title: 'Accessibility is architecture, not a final checklist',
		body: 'Semantic markup, predictable focus management, readable contrast, and reduced-motion support belong in the foundation of every component library. Building inclusively from day one makes software stronger for everyone.',
	},
	{
		number: '03',
		title: 'Systems that accelerate people',
		body: 'A good component library gets out of the way. Clear APIs, honest documentation, and shared language between design and engineering let teams spend their energy on hard product problems instead of reinventing buttons.',
	},
]

export default function ProcessPage() {
	return (
		<>
			<EditorialSection surface="base" spacing="compact">
				<EditorialGrid className="items-end">
					<div className="md:col-span-9 space-y-5">
						<h1 className="type-display-xl text-ink">
							<span className="font-medium">Design roots</span> <SlashDivider />{' '}
							<span className="font-light text-ink-muted">systems thinking</span>
						</h1>
						<p className="type-lead text-ink-muted max-w-2xl">
							I work comfortably across every stage of the software development lifecycle, bridging visual
							craft, accessible component architecture, and cross-functional delivery from discovery
							through post-launch iteration.
						</p>
					</div>
					<div className="md:col-span-3 flex md:justify-end">
						<SolidBlob aria-hidden="true" className="w-20 h-20 opacity-85" />
					</div>
				</EditorialGrid>
			</EditorialSection>

			<EditorialSection surface="alt" spacing="default">
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14">
					<h2 className="type-display-md text-ink">
						<span className="font-medium">End-to-End</span>{' '}
						<span className="font-light text-ink-muted">Workflow</span>
					</h2>
					<p className="text-sm text-ink-muted max-w-md">
						Select a stage to see how I partner with contributors across the full SDLC.
					</p>
				</div>
				<ProcessWorkflow />
			</EditorialSection>

			<EditorialSection surface="base" spacing="default">
				<div className="space-y-10">
					<div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
						<h2 className="type-display-md text-ink">
							<span className="font-medium">Technical</span>{' '}
							<span className="font-light text-ink-muted">Stack</span>
						</h2>
						<p className="text-sm text-ink-muted max-w-md">
							Tools and practices I reach for daily to ship reliable, responsive products.
						</p>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
						{STACK_GROUPS.map((group) => (
							<div
								key={group.category}
								className="p-6 bg-surface-card border border-line space-y-4"
							>
								<h3 className="text-base font-medium text-ink border-b border-line pb-3">
									{group.category}
								</h3>
								<ul className="space-y-2.5 text-sm text-ink-muted">
									{group.items.map((item) => (
										<li key={item} className="text-ink/85">
											{item}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
			</EditorialSection>

			<EditorialSection surface="alt" spacing="default" bordered={false}>
				<div className="space-y-10">
					<h2 className="type-display-md text-ink">
						<span className="font-medium">Craft &amp;</span>{' '}
						<span className="font-light text-ink-muted">Philosophy</span>
					</h2>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{PRINCIPLES.map((principle) => (
							<div
								key={principle.number}
								className="p-6 bg-surface-card border border-line space-y-3"
							>
								<p className="type-eyebrow text-accent text-xs">{principle.number}</p>
								<h3 className="text-xl font-medium text-ink">{principle.title}</h3>
								<p className="text-sm md:text-base text-ink-muted leading-relaxed">{principle.body}</p>
							</div>
						))}
					</div>

					<div className="pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
						<p className="type-lead text-ink-muted">
							See how these principles come together in real shipping work.
						</p>
						<div className="flex flex-wrap gap-3">
							<Button href="/projects" size="large">
								View Case Studies
							</Button>
							<Button href="/#contact" size="large" variant="outline">
								Let&apos;s Connect
							</Button>
						</div>
					</div>
				</div>
			</EditorialSection>
		</>
	)
}
