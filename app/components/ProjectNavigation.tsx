import Link from '@/lib/Link'
import { Project } from '@/utils/types'
import BackArrowIcon from '@/lib/BackArrowIcon'
import ForwardArrowIcon from '@/lib/ForwardArrowIcon'
import { PROJECTS_URL } from '@/utils/constants'

export type ProjectNavigationProps = {
	previousProject: Project
	nextProject: Project
}

export default function ProjectNavigation({ previousProject, nextProject }: ProjectNavigationProps) {
	return (
		<nav
			aria-label="Adjacent case studies"
			className="bg-surface border-t border-line transition-colors"
		>
			<div className="container grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-line">
				<Link
					className="group py-10 md:py-14 md:pr-10 flex items-center justify-between gap-6 transition-colors"
					href={`${PROJECTS_URL}/${previousProject.handle}`}
				>
					<BackArrowIcon className="w-5 h-5 text-ink-muted group-hover:text-accent transition-all duration-200 group-hover:-translate-x-1 shrink-0" />
					<div className="text-right space-y-1.5 min-w-0">
						<p className="type-eyebrow text-ink-muted text-[11px]">Previous Project</p>
						<h4 className="text-2xl md:text-3xl font-medium tracking-tight text-ink group-hover:text-accent transition-colors truncate">
							{previousProject.title.short.text}
						</h4>
						<p className="text-sm text-ink-muted truncate">{previousProject.title.short.subtitle}</p>
					</div>
				</Link>

				<Link
					className="group py-10 md:py-14 md:pl-10 flex items-center justify-between gap-6 transition-colors"
					href={`${PROJECTS_URL}/${nextProject.handle}`}
				>
					<div className="text-left space-y-1.5 min-w-0">
						<p className="type-eyebrow text-ink-muted text-[11px]">Next Project</p>
						<h4 className="text-2xl md:text-3xl font-medium tracking-tight text-ink group-hover:text-accent transition-colors truncate">
							{nextProject.title.short.text}
						</h4>
						<p className="text-sm text-ink-muted truncate">{nextProject.title.short.subtitle}</p>
					</div>
					<ForwardArrowIcon className="w-5 h-5 text-ink-muted group-hover:text-accent transition-all duration-200 group-hover:translate-x-1 shrink-0" />
				</Link>
			</div>
		</nav>
	)
}
