'use client'

import Image from 'next/image'
import Link from '@/lib/Link'
import Badge from '@/lib/Badge'
import ComingSoonDeviceMockup from './ComingSoonDeviceMockup'
import { PROJECTS_URL } from '@/utils/constants'
import { usePrefersReducedMotion, useScrollSteps } from '@/lib/useScrollSteps'
import type { Project } from '@/utils/types'

function CaseStudyVisual({ project }: { project: Project }) {
	if (project.coverImage) {
		return (
			<div className="relative w-full aspect-[16/9]">
				<Image
					alt={project.coverImage.alt || project.title.long.text}
					src={project.coverImage.src}
					fill
					className="object-contain"
					sizes="(max-width: 1024px) 100vw, 66vw"
				/>
			</div>
		)
	}

	return (
		<div className="relative w-full aspect-[16/9] flex items-center justify-center">
			<ComingSoonDeviceMockup />
		</div>
	)
}

function CaseStudyCopy({ project, index }: { project: Project; index: number }) {
	return (
		<div className="flex flex-col gap-5">
			<div className="flex flex-wrap items-center gap-2.5 text-ink-muted">
				<span className="type-eyebrow text-xs text-ink-muted">{String(index + 1).padStart(2, '0')}</span>
				<span aria-hidden="true" className="type-eyebrow text-xs text-ink-muted select-none">
					{'//'}
				</span>
				<span className="type-eyebrow text-xs text-ink-muted">{project.company}</span>
				{project.status === 'coming-soon' ? <Badge variant="orange">Coming Soon</Badge> : null}
			</div>

			<h3 className="text-2xl md:text-3xl leading-[1.22] tracking-tight text-ink">
				<span className="font-medium">{project.title.long.text}:</span>{' '}
				<span className="font-light text-ink-muted">{project.title.long.subtitle}</span>
			</h3>

			<p className="text-sm md:text-base text-ink-muted leading-relaxed">{project.description}</p>

			<div className="flex flex-wrap gap-1.5">
				{project.tags.map((tag) => (
					<span
						key={tag}
						className="text-[11px] px-2 py-0.5 bg-surface-card border border-line text-ink-muted"
					>
						{tag}
					</span>
				))}
			</div>

			<div className="pt-1">
				<Link
					href={`${PROJECTS_URL}/${project.handle}`}
					variant="text"
					arrow="right"
					className="text-sm md:text-base"
				>
					{project.status === 'coming-soon' ? 'Preview Planned Case Study' : 'Read Case Study'}
				</Link>
			</div>
		</div>
	)
}

export type FeaturedWorkShowcaseProps = {
	projects: Project[]
}

export default function FeaturedWorkShowcase({ projects }: FeaturedWorkShowcaseProps) {
	const reducedMotion = usePrefersReducedMotion()

	const { activeIndex, registerStep, selectStep } = useScrollSteps({
		count: projects.length,
		enabled: true,
		initialIndex: -1,
	})

	return (
		<>
			{/* Mobile & Tablet (< lg): Clean full-width stacked layout */}
			<div className="lg:hidden flex flex-col divide-y divide-line">
				{projects.map((project, index) => (
					<article key={project.handle} className="py-12 first:pt-2 last:pb-2">
						<div className="flex flex-col gap-8">
							<CaseStudyVisual project={project} />
							<CaseStudyCopy project={project} index={index} />
						</div>
					</article>
				))}
			</div>

			{/* Desktop (lg+): 1/3 Text Left, 2/3 Sticky Visual Right */}
			<div className="hidden lg:grid lg:grid-cols-3 lg:gap-[var(--page-gutter)] items-start">
				{/* Left Column (1/3): Scrolling Case Study Chapters */}
				<div className="lg:col-span-1 flex flex-col">
					{projects.map((project, index) => {
						const isActive = reducedMotion ? true : index === activeIndex

						return (
							<article
								key={project.handle}
								ref={registerStep(index)}
								data-step-index={index}
								onFocusCapture={() => selectStep(index)}
								className="min-h-[85vh] xl:min-h-[90vh] flex flex-col justify-center py-16 xl:py-24"
							>
								<div
									className={`will-change-opacity transition-opacity duration-500 ease-out motion-reduce:transition-none ${
										isActive ? 'opacity-100' : 'opacity-0'
									}`}
								>
									<CaseStudyCopy project={project} index={index} />
								</div>
							</article>
						)
					})}
				</div>

				{/* Right Column (2/3): Sticky Visual Stage (Calm Dissolve, invisible until active) */}
				<div className="lg:col-span-2 sticky top-[72px] h-[calc(100svh-72px)] flex items-center">
					<div className="relative w-full aspect-[16/9]">
						{projects.map((project, index) => {
							const isActive = reducedMotion
								? index === (activeIndex === -1 ? 0 : activeIndex)
								: index === activeIndex

							return (
								<div
									key={project.handle}
									aria-hidden={!isActive}
									className={`absolute inset-0 flex items-center will-change-[transform,opacity] transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
										isActive
											? 'opacity-100 scale-100 z-20 pointer-events-auto'
											: 'opacity-0 scale-[1.02] z-10 pointer-events-none'
									}`}
								>
									<CaseStudyVisual project={project} />
								</div>
							)
						})}
					</div>
				</div>
			</div>
		</>
	)
}
