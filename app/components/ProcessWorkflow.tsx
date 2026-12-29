'use client'

import { useState } from 'react'
import Blob from '@/lib/Blob'
import Circle from '@/lib/Circle'
import Flash from '@/lib/Flash'
import LinedBlob from '@/lib/LinedBlob'
import SolidBlob from '@/lib/SolidBlob'
import SlashDivider from '@/lib/SlashDivider'

type WorkflowStage = {
	number: string
	title: string
	tagline: string
	description: string
	collaborators: string[]
	outcomes: string[]
}

const WORKFLOW_STAGES: WorkflowStage[] = [
	{
		number: '01',
		title: 'Discover',
		tagline: 'Frame the real problem before touching code',
		description:
			'Start by aligning on user needs, business goals, and technical constraints. Review existing research, audit edge cases, and ask hard questions early so the team solves the right problem.',
		collaborators: ['Product Managers', 'Designers', 'Users & Stakeholders'],
		outcomes: ['Clear problem framing', 'Scope & risk alignment', 'Accessibility requirements'],
	},
	{
		number: '02',
		title: 'Prototype',
		tagline: 'Test ideas quickly in the real medium',
		description:
			'Move from sketches and Figma flows into interactive browser prototypes early. Real devices, real keyboards, and real latency reveal interaction issues that static mocks hide.',
		collaborators: ['Product Designers', 'UX Researchers', 'Leadership'],
		outcomes: ['Interactive proof-of-concepts', 'Motion & responsive validation', 'Faster team decisions'],
	},
	{
		number: '03',
		title: 'Architect',
		tagline: 'Design systems and resilient frontend boundaries',
		description:
			'Shape component APIs, semantic tokens, state boundaries, and data contracts before scaling implementation. Clean abstractions keep teams moving quickly months after launch.',
		collaborators: ['Staff & Backend Engineers', 'API & AI Engineers', 'Design Systems'],
		outcomes: ['Composable component APIs', 'Typed data contracts', 'Tokenized theme architecture'],
	},
	{
		number: '04',
		title: 'Build',
		tagline: 'Production craft with semantic HTML and performance',
		description:
			'Implement responsive, accessible interfaces with strong TypeScript ergonomics, minimal client-side overhead, and close attention to typography, transitions, and failure states.',
		collaborators: ['Frontend Engineers', 'Designers', 'API & Database Engineers'],
		outcomes: ['Accessible semantic UI', 'Fast render & bundle budgets', 'Maintainable PRs'],
	},
	{
		number: '05',
		title: 'Verify',
		tagline: 'Ship confidently with QA, a11y, and observability',
		description:
			'Validate keyboard flows, screen readers, contrast ratios, automated tests, and preview deployments alongside QA and DevOps before anything reaches production.',
		collaborators: ['QA Engineers', 'Accessibility Specialists', 'DevOps & SRE'],
		outcomes: ['WCAG AA+ compliance', 'Cross-viewport QA', 'Clean CI/CD releases'],
	},
	{
		number: '06',
		title: 'Evolve',
		tagline: 'Measure real usage and iterate with intention',
		description:
			'Track performance metrics, error signals, and customer feedback post-launch to refine workflows, pay down friction, and fold proven patterns back into the shared design system.',
		collaborators: ['Analytics', 'Support & Customer Success', 'Engineering Leadership'],
		outcomes: ['Core Web Vitals tracking', 'System documentation updates', 'Continuous improvement'],
	},
]

function StageAccent({ index }: { index: number }) {
	const variant = index % 5
	if (variant === 0) return <SolidBlob className="pointer-events-none absolute -top-8 -right-8 w-40 opacity-55" />
	if (variant === 1) return <Flash className="pointer-events-none absolute -bottom-8 -right-8 w-40 opacity-55" />
	if (variant === 2) return <Blob className="pointer-events-none absolute -top-8 -right-8 w-44 opacity-50" />
	if (variant === 3) return <LinedBlob className="pointer-events-none absolute -bottom-10 -right-10 w-48 opacity-55" />
	return (
		<Circle
			className="pointer-events-none absolute -top-8 -right-8 w-36 opacity-55"
			circleClassName="fill-orange/70 dark:fill-yellow/50"
		/>
	)
}

export default function ProcessWorkflow() {
	const [activeIndex, setActiveIndex] = useState<number>(0)
	const activeStage = WORKFLOW_STAGES[activeIndex]

	return (
		<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
			<div className="lg:col-span-5 flex flex-col" role="tablist" aria-label="SDLC workflow stages">
				{WORKFLOW_STAGES.map((stage, index) => {
					const isActive = index === activeIndex

					return (
						<button
							key={stage.number}
							type="button"
							role="tab"
							aria-selected={isActive}
							onClick={() => setActiveIndex(index)}
							className={`relative text-left flex items-baseline justify-between gap-4 py-4 md:py-5 border-y border-line -mt-px first:mt-0 hover:z-10 focus-visible:z-10 hover:border-accent focus-visible:border-accent focus-visible:outline-none transition-colors ${
								isActive ? 'border-accent z-10' : ''
							}`}
						>
							<div className="flex items-baseline gap-3">
								<span className="type-eyebrow text-accent text-xs w-6 shrink-0">{stage.number}</span>
								<SlashDivider className="text-lg" />
								<span
									className={`text-2xl md:text-3xl tracking-tight transition-colors ${
										isActive ? 'font-medium text-ink' : 'font-light text-ink-muted hover:text-ink'
									}`}
								>
									{stage.title}
								</span>
							</div>
							<span
								aria-hidden="true"
								className={`text-sm transition-colors ${isActive ? 'text-accent' : 'text-ink-muted/50'}`}
							>
								{isActive ? '●' : '→'}
							</span>
						</button>
					)
				})}
			</div>

			<div className="lg:col-span-7" role="tabpanel">
				<div className="relative p-6 md:p-8 bg-surface-card border border-line overflow-hidden space-y-6">
					<StageAccent index={activeIndex} />

					<div className="relative z-10 space-y-3">
						<p className="type-eyebrow text-xs flex items-center gap-2">
							<span className="text-accent">Stage {activeStage.number}</span>
							<SlashDivider />
							<span className="text-ink-muted">{String(WORKFLOW_STAGES.length).padStart(2, '0')}</span>
						</p>
						<h3 className="type-display-md font-medium text-ink">{activeStage.title}</h3>
						<p className="text-lg font-normal text-ink-muted">{activeStage.tagline}</p>
					</div>

					<p className="relative z-10 type-lead text-ink-muted">{activeStage.description}</p>

					<div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-line">
						<div className="space-y-2.5">
							<p className="type-eyebrow text-ink-muted text-[11px]">Key Collaborators</p>
							<ul className="space-y-1.5 text-sm text-ink">
								{activeStage.collaborators.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
						<div className="space-y-2.5">
							<p className="type-eyebrow text-ink-muted text-[11px]">Focus &amp; Outputs</p>
							<ul className="space-y-1.5 text-sm text-ink">
								{activeStage.outcomes.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
