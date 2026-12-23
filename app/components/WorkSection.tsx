import { flagshipProjects, projects } from '@/data/projects'
import EditorialSection from '@/lib/EditorialSection'
import Button from '@/lib/Button'
import FlagshipWorkList from './FlagshipWorkList'
import ScrollAnimation from './ScrollAnimation'

export default function WorkSection() {
	return (
		<EditorialSection id="featured-projects" surface="base" spacing="default">
			<ScrollAnimation classNameInView="transition-all translate-y-0 duration-700">
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
					<h2 className="type-display-lg text-ink">
						<span className="font-bold">Featured</span>{' '}
						<span className="font-light text-ink-muted">Work</span>
					</h2>
					<p className="text-sm md:text-base text-ink-muted max-w-md">
						Four core engagements spanning AI product craft, enterprise design systems, e-commerce
						rebranding, and high-traffic public infrastructure.
					</p>
				</div>

				<FlagshipWorkList projects={flagshipProjects} />

				<div className="mt-12 md:mt-16 pt-8 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
					<p className="text-sm text-ink-muted">
						Looking for the full archive? Explore all {projects.length} flagship and secondary projects.
					</p>
					<Button href="/projects" size="large" variant="outline">
						View All Projects ({projects.length})
					</Button>
				</div>
			</ScrollAnimation>
		</EditorialSection>
	)
}
