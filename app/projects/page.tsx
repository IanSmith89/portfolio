import type { Metadata } from 'next'
import EditorialSection, { EditorialGrid } from '@/lib/EditorialSection'
import Circle from '@/lib/Circle'
import FlagshipWorkList from '@/components/FlagshipWorkList'
import SecondaryWorkList from '@/components/SecondaryWorkList'
import Button from '@/lib/Button'
import { flagshipProjects, projects, secondaryProjects } from '@/data/projects'

export const metadata: Metadata = {
	title: 'Work',
	description:
		'Selected frontend engineering, design systems, and UX case studies by Ian J. Smith across 13 flagship and secondary projects.',
}

export default function ProjectsPage() {
	return (
		<>
			<EditorialSection surface="base" spacing="compact">
				<EditorialGrid className="items-end">
					<div className="md:col-span-8 space-y-5">
						<h1 className="type-display-xl text-ink">
							<span className="font-medium">Selected</span>{' '}
							<span className="font-light text-ink-muted">Work</span>
						</h1>
						<p className="type-lead text-ink-muted max-w-2xl">
							{projects.length} projects spanning AI product engineering, enterprise design systems,
							e-commerce architecture, public infrastructure, and interactive web experiences.
						</p>
					</div>
					<div className="md:col-span-4 flex md:justify-end items-center gap-6">
						<div className="text-left md:text-right">
							<p className="text-3xl md:text-4xl font-medium text-ink">{projects.length}</p>
							<p className="type-eyebrow text-ink-muted text-[11px]">Total Case Studies</p>
						</div>
						<Circle
							aria-hidden="true"
							className="w-14 h-14 shrink-0"
							circleClassName="fill-red/70 dark:fill-red/50 mix-blend-hard-light"
						/>
					</div>
				</EditorialGrid>
			</EditorialSection>

			<EditorialSection surface="alt" spacing="default">
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14">
					<h2 className="type-display-md text-ink">
						<span className="font-medium">Flagship</span>{' '}
						<span className="font-light text-ink-muted">Case Studies</span>
					</h2>
					<p className="text-sm text-ink-muted max-w-md">
						Deep-dive engagements highlighting system architecture, multi-team leadership, and product
						craft.
					</p>
				</div>
				<FlagshipWorkList projects={flagshipProjects} />
			</EditorialSection>

			<EditorialSection surface="base" spacing="default" bordered={false}>
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14">
					<h2 className="type-display-md text-ink">
						<span className="font-medium">Additional</span>{' '}
						<span className="font-light text-ink-muted">Projects</span>
					</h2>
					<p className="text-sm text-ink-muted max-w-md">
						Compact case studies, interactive builds, and NDA-safe technical notes across enterprise,
						agency, and personal work.
					</p>
				</div>
				<SecondaryWorkList projects={secondaryProjects} />

				<div className="mt-14 pt-8 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
					<p className="text-sm text-ink-muted">
						Want to walk through any of these projects or discuss NDA-protected work in more detail?
					</p>
					<Button href="/#contact" variant="outline">
						Get in Touch
					</Button>
				</div>
			</EditorialSection>
		</>
	)
}
