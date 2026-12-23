'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from '@/lib/Link'
import ForwardArrowIcon from '@/lib/ForwardArrowIcon'
import Blob from '@/lib/Blob'
import Circle from '@/lib/Circle'
import Flash from '@/lib/Flash'
import LinedBlob from '@/lib/LinedBlob'
import { PROJECTS_URL } from '@/utils/constants'
import type { Project } from '@/utils/types'

export type FlagshipWorkListProps = {
	projects: Project[]
}

function PreviewCollageAccent({ index }: { index: number }) {
	const variant = index % 4

	if (variant === 0) return <Blob className="pointer-events-none absolute -top-8 -right-8 w-44 opacity-60" />
	if (variant === 1) return <LinedBlob className="pointer-events-none absolute -bottom-10 -left-10 w-52 opacity-65" />
	if (variant === 2) return <Flash className="pointer-events-none absolute -top-8 -left-8 w-44 opacity-60" />
	return (
		<Circle
			className="pointer-events-none absolute -bottom-8 -right-8 w-40 opacity-65"
			circleClassName="fill-orange/70 dark:fill-yellow/50"
		/>
	)
}

export default function FlagshipWorkList({ projects }: FlagshipWorkListProps) {
	const [activeIndex, setActiveIndex] = useState<number>(0)
	const activeProject = projects[activeIndex] ?? projects[0]

	return (
		<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
			<div className="lg:col-span-7 flex flex-col">
				{projects.map((project, index) => {
					const isActive = index === activeIndex
					const number = String(index + 1).padStart(2, '0')

					return (
						<Link
							key={project.handle}
							href={`${PROJECTS_URL}/${project.handle}`}
							onMouseEnter={() => setActiveIndex(index)}
							onFocus={() => setActiveIndex(index)}
							className={`relative group flex flex-col gap-3 py-6 md:py-8 border-y border-line -mt-px first:mt-0 hover:z-10 focus-visible:z-10 hover:border-accent focus-visible:border-accent transition-colors ${
								isActive ? 'lg:border-accent lg:z-10' : ''
							}`}
						>
							<div className="flex items-center justify-between gap-4">
								<div className="flex items-center gap-3">
									<span className="type-eyebrow text-accent">{number}</span>
									<span className="text-xs text-ink-muted">{project.year}</span>
									{project.status === 'coming-soon' ? (
										<span className="px-2 py-0.5 rounded-[2px] text-[11px] font-medium border border-accent/30 bg-accent-soft text-accent">
											Coming Soon
										</span>
									) : null}
								</div>
								<ForwardArrowIcon className="text-ink-muted group-hover:text-accent transition-all duration-200 group-hover:translate-x-1" />
							</div>

							<h3
								className={`type-display-md tracking-tight transition-colors ${
									isActive
										? 'font-bold text-ink'
										: 'font-bold text-ink lg:font-light lg:text-ink-muted group-hover:text-ink group-focus-visible:text-ink'
								}`}
							>
								{project.title.short.text}
							</h3>

							<div className="flex flex-wrap items-center justify-between gap-2">
								<p className="text-sm md:text-base text-ink-muted">{project.title.short.subtitle}</p>
								{project.chapters?.length ? (
									<span className="text-xs text-ink-muted">
										{project.chapters.length} Chapters
									</span>
								) : null}
							</div>

							{/* Mobile / tablet compact preview */}
							<div className="lg:hidden mt-2">
								{project.coverImage ? (
									<div className="relative aspect-[16/9] w-full rounded-[2px] overflow-hidden border border-line bg-surface-card">
										<Image
											alt={project.coverImage.alt || project.title.short.text}
											src={project.coverImage.src}
											fill
											className="object-cover"
											sizes="(max-width: 1024px) 100vw, 50vw"
										/>
									</div>
								) : (
									<div className="p-4 rounded-[2px] border border-line bg-surface-card space-y-2">
										<p className="text-sm text-ink-muted leading-relaxed">{project.description}</p>
									</div>
								)}
							</div>
						</Link>
					)
				})}
			</div>

			{/* Desktop Sticky Editorial Collage Preview */}
			<div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
				<div className="relative p-6 rounded-[2px] border border-line bg-surface-card overflow-hidden">
					<PreviewCollageAccent index={activeIndex} />

					<div className="relative z-10 space-y-5">
						<div className="flex items-center justify-between gap-3">
							<span className="type-eyebrow text-ink-muted">{activeProject.company}</span>
							<span className="text-xs text-ink-muted">{activeProject.role}</span>
						</div>

						{activeProject.coverImage ? (
							<div className="relative aspect-[16/10] w-full rounded-[2px] overflow-hidden border border-line bg-surface">
								<Image
									key={activeProject.handle}
									alt={activeProject.coverImage.alt || activeProject.title.short.text}
									src={activeProject.coverImage.src}
									fill
									className="object-cover"
									sizes="40vw"
								/>
							</div>
						) : (
							<div className="relative p-5 rounded-[2px] border border-line bg-surface space-y-4">
								<span className="inline-block px-2 py-0.5 rounded-[2px] text-[11px] font-medium border border-accent/30 bg-accent-soft text-accent">
									{activeProject.status === 'coming-soon' ? 'Case Study In Progress' : 'NDA Protected'}
								</span>
								{activeProject.chapters?.length ? (
									<ul className="space-y-2.5">
										{activeProject.chapters.map((chapter, i) => (
											<li
												key={chapter.id}
												className="flex items-baseline gap-3 text-sm border-b border-line pb-2 last:border-b-0 last:pb-0"
											>
												<span className="type-eyebrow text-accent text-[11px]">
													{String(i + 1).padStart(2, '0')}
												</span>
												<span className="font-medium text-ink">{chapter.title}</span>
											</li>
										))}
									</ul>
								) : null}
							</div>
						)}

						<p className="text-sm text-ink-muted leading-relaxed">{activeProject.description}</p>

						<div className="flex flex-wrap gap-1.5">
							{activeProject.tags.slice(0, 4).map((tag) => (
								<span
									key={tag}
									className="text-[11px] px-2 py-0.5 rounded-[2px] bg-surface-alt border border-line text-ink-muted"
								>
									{tag}
								</span>
							))}
						</div>

						<div className="pt-1">
							<Link
								href={`${PROJECTS_URL}/${activeProject.handle}`}
								variant="text"
								arrow="right"
								className="text-sm"
							>
								{activeProject.status === 'coming-soon'
									? 'Preview Planned Case Study'
									: 'Read Case Study'}
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
