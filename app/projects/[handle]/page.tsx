import { Metadata, ResolvingMetadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { flagshipProjects, getProjectByHandle, projects } from '@/data/projects'
import { Project, Section } from '@/utils/types'
import Button from '@/lib/Button'
import Link from '@/lib/Link'
import BackArrowIcon from '@/lib/BackArrowIcon'
import Blob from '@/lib/Blob'
import Circle from '@/lib/Circle'
import Flash from '@/lib/Flash'
import LinedBlob from '@/lib/LinedBlob'
import ContainerSection from '@/components/ContainerSection'
import ProjectNavigation from '@/components/ProjectNavigation'
import { METADATA, ORIGIN, PROJECTS_URL, DEFAULT_TITLE } from '@/utils/constants'

type ProjectPageProps = {
	params: Promise<{
		handle: string
	}>
}

const NDA_HIGHLIGHTS: Record<string, string[]> = {
	'boeing-collinear': [
		'Designed and engineered mission-critical web interfaces for aerospace flight-test teams.',
		'Translated dense telemetry and operational workflows into clear, scannable views built for fast decision-making.',
		'Partnered across UX, systems engineering, and domain experts under strict security and NDA boundaries.',
	],
	'microsoft-xcloud': [
		'Prototyped and engineered responsive mobile interfaces for Xbox Cloud Gaming.',
		'Focused on 60fps interaction physics, touch-friendly controls, and low-latency visual feedback across mobile viewports.',
		'Iterated rapidly in browser prototypes alongside product design and engineering leads.',
	],
}

function FlagshipCollageAccent({ index }: { index: number }) {
	const variant = index % 4
	if (variant === 0) return <Blob aria-hidden="true" className="w-16 h-16 md:w-20 md:h-20 shrink-0 opacity-80" />
	if (variant === 1)
		return <LinedBlob aria-hidden="true" className="w-16 h-16 md:w-20 md:h-20 shrink-0 opacity-80" />
	if (variant === 2) return <Flash aria-hidden="true" className="w-16 h-16 md:w-20 md:h-20 shrink-0 opacity-80" />
	return (
		<Circle
			aria-hidden="true"
			className="w-14 h-14 md:w-16 md:h-16 shrink-0 opacity-80"
			circleClassName="fill-orange dark:fill-yellow"
		/>
	)
}

export function generateStaticParams() {
	return projects.map(({ handle }) => ({ handle }))
}

export async function generateMetadata(
	{ params }: ProjectPageProps,
	parent: ResolvingMetadata
): Promise<Metadata | undefined> {
	const { handle: projectHandle } = await params
	const project = getProjectByHandle(projectHandle)

	if (project) {
		const { description } = project
		const title = `${project.title.long.text}: ${project.title.long.subtitle}`
		const parentOpenGraph = (await parent).openGraph

		return {
			...METADATA,
			title,
			description,
			openGraph: {
				...METADATA.openGraph,
				url: `${ORIGIN}${PROJECTS_URL}/${project.handle}`,
				title: `${title} | ${DEFAULT_TITLE}`,
				description,
				images: [
					...(project.coverImage
						? [
								{
									url: project.coverImage.src,
									height: project.coverImage.height,
									width: project.coverImage.width,
								},
							]
						: []),
					...(parentOpenGraph?.images || []),
				],
			},
		}
	}
}

function FlagshipHero({ project, flagshipIndex }: { project: Project; flagshipIndex: number }) {
	const { company, coverImage, description, role, status, tags, title, website, year } = project

	return (
		<section className="bg-surface border-b border-line transition-colors">
			<div className="container py-10 md:py-16 space-y-8 md:space-y-10">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<Link href="/projects" variant="subtle" className="gap-2">
						<BackArrowIcon className="transition-transform duration-200 group-hover:-translate-x-1" />
						<span>Back to All Projects</span>
					</Link>
					<div className="flex items-center gap-2">
						<span className="px-2 py-0.5 rounded-[2px] text-[11px] font-medium border border-line-strong bg-surface-card text-ink-muted">
							Flagship Case Study
						</span>
						{status === 'coming-soon' ? (
							<span className="px-2 py-0.5 rounded-[2px] text-[11px] font-medium border border-accent/30 bg-accent-soft text-accent">
								Coming Soon
							</span>
						) : null}
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
					<div className="lg:col-span-10 space-y-5">
						<h1 className="type-display-lg text-ink">
							<span className="font-bold">{title.long.text}:</span>{' '}
							<span className="font-light text-ink-muted">{title.long.subtitle}</span>
						</h1>
						<p className="type-lead text-ink-muted max-w-3xl">{description}</p>
						{website ? (
							<div className="pt-1">
								<Button href={website.href} target="_blank" variant="outline">
									{website.text}
								</Button>
							</div>
						) : null}
					</div>
					<div className="hidden lg:flex lg:col-span-2 justify-end">
						<FlagshipCollageAccent index={flagshipIndex} />
					</div>
				</div>

				<dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-5 border-y border-line">
					<div className="space-y-1">
						<dt className="type-eyebrow text-ink-muted text-[11px]">Company</dt>
						<dd className="text-sm font-medium text-ink">{company}</dd>
					</div>
					<div className="space-y-1">
						<dt className="type-eyebrow text-ink-muted text-[11px]">Role</dt>
						<dd className="text-sm font-medium text-ink">{role}</dd>
					</div>
					<div className="space-y-1">
						<dt className="type-eyebrow text-ink-muted text-[11px]">Timeline</dt>
						<dd className="text-sm font-medium text-ink">{year}</dd>
					</div>
					<div className="space-y-1.5">
						<dt className="type-eyebrow text-ink-muted text-[11px]">Focus</dt>
						<dd className="flex flex-wrap gap-1.5">
							{tags.map((tag) => (
								<span
									key={tag}
									className="text-[11px] px-2 py-0.5 rounded-[2px] bg-surface-alt border border-line text-ink-muted"
								>
									{tag}
								</span>
							))}
						</dd>
					</div>
				</dl>

				{coverImage ? (
					<div className="rounded-[2px] border border-line bg-surface-card overflow-hidden p-2 md:p-4">
						<Image
							alt={coverImage.alt || title.long.text}
							src={coverImage.src}
							className="w-full h-auto"
							preload
							width={coverImage.width}
							height={coverImage.height}
							placeholder="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
						/>
					</div>
				) : null}
			</div>
		</section>
	)
}

function SecondaryHero({ project }: { project: Project }) {
	const { company, coverImage, description, role, status, tags, title, website, year } = project

	return (
		<section className="bg-surface border-b border-line transition-colors">
			<div className="container py-10 md:py-14 space-y-8">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<Link href="/projects" variant="subtle" className="gap-2">
						<BackArrowIcon className="transition-transform duration-200 group-hover:-translate-x-1" />
						<span>Back to All Projects</span>
					</Link>
					<div className="flex items-center gap-2">
						<span className="px-2 py-0.5 rounded-[2px] text-[11px] font-medium border border-line-strong bg-surface-card text-ink-muted">
							{status === 'nda' ? 'NDA Technical Note' : 'Case Study'}
						</span>
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
					<div className={`${coverImage ? 'lg:col-span-6' : 'lg:col-span-9'} space-y-5`}>
						<h1 className="type-display-md text-ink">
							<span className="font-bold">{title.long.text}:</span>{' '}
							<span className="font-light text-ink-muted">{title.long.subtitle}</span>
						</h1>
						<p className="type-lead text-ink-muted">{description}</p>

						<div className="flex flex-wrap gap-x-6 gap-y-2 py-4 border-y border-line text-sm">
							<div>
								<span className="text-ink-muted">Company: </span>
								<span className="font-medium text-ink">{company}</span>
							</div>
							<div>
								<span className="text-ink-muted">Role: </span>
								<span className="font-medium text-ink">{role}</span>
							</div>
							<div>
								<span className="text-ink-muted">Year: </span>
								<span className="font-medium text-ink">{year}</span>
							</div>
						</div>

						<div className="flex flex-wrap gap-1.5">
							{tags.map((tag) => (
								<span
									key={tag}
									className="text-[11px] px-2 py-0.5 rounded-[2px] bg-surface-alt border border-line text-ink-muted"
								>
									{tag}
								</span>
							))}
						</div>

						{website ? (
							<div className="pt-1">
								<Button href={website.href} target="_blank" variant="outline">
									{website.text}
								</Button>
							</div>
						) : null}
					</div>

					{coverImage ? (
						<div className="lg:col-span-6 rounded-[2px] border border-line bg-surface-card overflow-hidden p-2">
							<Image
								alt={coverImage.alt || title.long.text}
								src={coverImage.src}
								className="w-full h-auto"
								preload
								width={coverImage.width}
								height={coverImage.height}
								placeholder="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
							/>
						</div>
					) : null}
				</div>
			</div>
		</section>
	)
}

export default async function ProjectPage({ params }: ProjectPageProps) {
	const { handle: projectHandle } = await params
	const projectIndex = projects.findIndex(({ handle }) => handle === projectHandle)

	if (projectIndex === -1) notFound()

	const project = projects[projectIndex]
	const previousProjectIndex = projectIndex > 0 ? projectIndex - 1 : projects.length - 1
	const nextProjectIndex = projectIndex + 1 < projects.length ? projectIndex + 1 : 0

	const { chapters, handle, sections, status, tier } = project
	const previousProject = projects[previousProjectIndex]
	const nextProject = projects[nextProjectIndex]
	const flagshipIndex = flagshipProjects.findIndex((p) => p.handle === handle)

	return (
		<>
			{tier === 'flagship' ? (
				<FlagshipHero project={project} flagshipIndex={Math.max(flagshipIndex, 0)} />
			) : (
				<SecondaryHero project={project} />
			)}

			{chapters?.length ? (
				<section className="bg-surface-alt border-b border-line py-12 md:py-16 transition-colors">
					<div className="container space-y-6">
						<div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
							<h2 className="text-xl md:text-2xl text-ink">
								<span className="font-bold">
									{status === 'coming-soon' ? 'Planned Chapters' : 'Case Study Chapters'}
								</span>{' '}
								<span className="font-light text-ink-muted">
									({String(chapters.length).padStart(2, '0')})
								</span>
							</h2>
							{status === 'coming-soon' ? (
								<p className="text-sm text-ink-muted">
									Full write-up and NDA-safe interactive demos are currently in progress.
								</p>
							) : null}
						</div>

						<div
							className={`grid grid-cols-1 gap-5 ${
								chapters.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
							}`}
						>
							{chapters.map((chapter, i) => (
								<div
									key={chapter.id}
									className="p-6 rounded-[2px] bg-surface-card border border-line space-y-2.5"
								>
									<p className="type-eyebrow text-accent text-xs">{String(i + 1).padStart(2, '0')}</p>
									<h3 className="text-lg font-bold text-ink">{chapter.title}</h3>
									<p className="text-sm text-ink-muted leading-relaxed">{chapter.summary}</p>
								</div>
							))}
						</div>

						{status === 'coming-soon' ? (
							<div className="pt-4 flex flex-wrap items-center gap-4">
								<Button href="#contact">Request a Live Walkthrough</Button>
								<Link href="/projects" variant="text" arrow="right" className="text-sm">
									Explore Published Case Studies
								</Link>
							</div>
						) : null}
					</div>
				</section>
			) : null}

			{status === 'nda' && sections.length === 0 ? (
				<section className="bg-surface-alt border-b border-line py-14 md:py-20 transition-colors">
					<div className="container max-w-4xl space-y-8">
						<div className="p-6 md:p-8 rounded-[2px] bg-surface-card border border-line space-y-5">
							<p className="type-eyebrow text-accent text-xs">NDA Protected Work</p>
							<h2 className="text-2xl md:text-3xl font-bold text-ink">
								Technical &amp; UX Highlights
							</h2>
							<p className="text-base text-ink-muted leading-relaxed">
								Public screenshots and code artifacts for this engagement are restricted under NDA.
								Here is a high-level summary of my focus and contributions:
							</p>
							<ul className="space-y-3 pt-2 border-t border-line">
								{(NDA_HIGHLIGHTS[handle] || []).map((point, idx) => (
									<li key={point} className="flex items-start gap-3 text-sm md:text-base text-ink">
										<span className="type-eyebrow text-accent text-xs pt-1 shrink-0">
											{String(idx + 1).padStart(2, '0')}
										</span>
										<span>{point}</span>
									</li>
								))}
							</ul>
							<div className="pt-4 flex flex-wrap items-center gap-4">
								<Button href="#contact">Discuss in an Interview</Button>
								<Link href="/projects" variant="text" arrow="right" className="text-sm">
									View All Projects
								</Link>
							</div>
						</div>
					</div>
				</section>
			) : null}

			{sections.map((section, i) => {
				if (section.type === Section.CONTAINER) return <ContainerSection key={i} section={section} />

				if (section.type === Section.HEADER) {
					const headerSectionNumber = sections
						.slice(0, i + 1)
						.filter((item) => item.type === Section.HEADER).length
					return (
						<section
							key={i}
							className="bg-surface-alt border-b border-line py-12 md:py-16 transition-colors"
						>
							<div className="container flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
								<span className="type-eyebrow text-accent text-xs">
									Section {String(headerSectionNumber).padStart(2, '0')}
								</span>
								<h2 className="type-display-md font-bold text-ink">{section.title}</h2>
							</div>
						</section>
					)
				}
			})}

			<ProjectNavigation previousProject={previousProject} nextProject={nextProject} />
		</>
	)
}
