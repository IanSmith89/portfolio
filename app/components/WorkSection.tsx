import { flagshipProjects } from '@/data/projects'
import EditorialSection from '@/lib/EditorialSection'
import FeaturedWorkShowcase from './FeaturedWorkShowcase'

export default function WorkSection() {
	return (
		<EditorialSection
			id="featured-projects"
			surface="alt"
			spacing="none"
			className="pt-16 md:pt-20 lg:pt-24 pb-10 md:pb-14 lg:pb-0"
		>
			<div className="mb-4 md:mb-6 lg:mb-0">
				<h2 className="type-display-md font-medium text-ink">Featured Projects</h2>
			</div>

			<FeaturedWorkShowcase projects={flagshipProjects} />
		</EditorialSection>
	)
}
