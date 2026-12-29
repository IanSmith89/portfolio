'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from '@/lib/Link'
import ForwardArrowIcon from '@/lib/ForwardArrowIcon'
import SlashDivider from '@/lib/SlashDivider'
import { PROJECTS_URL } from '@/utils/constants'
import type { Project } from '@/utils/types'

export type SecondaryWorkListProps = {
	projects: Project[]
}

export default function SecondaryWorkList({ projects }: SecondaryWorkListProps) {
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
							className={`relative group flex flex-col gap-2 py-5 border-y border-line -mt-px first:mt-0 hover:z-10 focus-visible:z-10 hover:border-accent focus-visible:border-accent transition-colors ${
								isActive ? 'lg:border-accent lg:z-10' : ''
							}`}
						>
							<div className="flex items-baseline justify-between gap-4">
								<div className="flex items-baseline gap-4 min-w-0">
									<span className="type-eyebrow text-accent text-xs w-6 shrink-0">{number}</span>
									<h3
										className={`text-xl md:text-2xl tracking-tight transition-colors truncate ${
											isActive
												? 'font-medium text-ink'
												: 'font-medium text-ink lg:font-light lg:text-ink-muted group-hover:text-ink group-focus-visible:text-ink'
										}`}
									>
										{project.title.short.text}
									</h3>
									{project.status === 'nda' ? (
										<span className="px-2 py-0.5 text-[11px] font-medium border border-line-strong bg-surface-alt text-ink-muted shrink-0">
											NDA
										</span>
									) : null}
								</div>

								<div className="flex items-center gap-3 shrink-0">
									<span className="hidden sm:inline text-xs text-ink-muted">{project.year}</span>
									<ForwardArrowIcon className="text-ink-muted group-hover:text-accent transition-all duration-200 group-hover:translate-x-1" />
								</div>
							</div>

							<div className="pl-10 flex flex-wrap items-center justify-between gap-2">
								<p className="text-sm text-ink-muted">{project.title.short.subtitle}</p>
								<span className="sm:hidden text-xs text-ink-muted">{project.year}</span>
							</div>
						</Link>
					)
				})}
			</div>

			<div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
				<div className="p-6 border border-line bg-surface-card space-y-5">
					<div className="flex flex-wrap items-center gap-2 text-xs">
						<span className="type-eyebrow text-ink-muted">{activeProject.company}</span>
						<SlashDivider className="type-eyebrow text-xs" />
						<span className="text-ink-muted font-light">{activeProject.year}</span>
					</div>

					{activeProject.coverImage ? (
						<div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-surface">
							<Image
								key={activeProject.handle}
								alt={activeProject.coverImage.alt || activeProject.title.short.text}
								src={activeProject.coverImage.src}
								fill
								className="object-cover"
								sizes="38vw"
							/>
						</div>
					) : (
						<div className="p-5 border border-line bg-surface space-y-2">
							<span className="inline-block px-2 py-0.5 text-[11px] font-medium border border-line-strong bg-surface-alt text-accent">
								NDA Protected Technical Note
							</span>
							<p className="text-sm text-ink font-medium">{activeProject.title.long.subtitle}</p>
							<p className="text-xs text-ink-muted">Role: {activeProject.role}</p>
						</div>
					)}

					<p className="text-sm text-ink-muted leading-relaxed">{activeProject.description}</p>

					<div className="flex flex-wrap gap-1.5">
						{activeProject.tags.map((tag) => (
							<span
								key={tag}
								className="text-[11px] px-2 py-0.5 bg-surface-alt border border-line text-ink-muted"
							>
								{tag}
							</span>
						))}
					</div>

					<Link
						href={`${PROJECTS_URL}/${activeProject.handle}`}
						variant="text"
						arrow="right"
						className="text-sm"
					>
						{activeProject.status === 'nda' ? 'View Technical Overview' : 'Read Case Study'}
					</Link>
				</div>
			</div>
		</div>
	)
}
