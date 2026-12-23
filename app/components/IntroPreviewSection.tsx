import EditorialSection, { EditorialGrid } from '@/lib/EditorialSection'
import Link from '@/lib/Link'
import Flash from '@/lib/Flash'
import SolidBlob from '@/lib/SolidBlob'
import ScrollAnimation from './ScrollAnimation'

export default function IntroPreviewSection() {
	return (
		<EditorialSection id="overview" surface="alt" spacing="default">
			<ScrollAnimation classNameInView="transition-all translate-y-0 duration-700">
				<EditorialGrid className="items-stretch">
					<div className="md:col-span-6 flex flex-col justify-between gap-8 pb-10 md:pb-0 md:pr-8 border-b md:border-b-0 md:border-r border-line">
						<div className="space-y-5">
							<h2 className="type-display-md text-ink">
								<span className="font-bold">Hi there,</span>{' '}
								<span className="font-light text-ink-muted">I&apos;m Ian.</span>
							</h2>
							<p className="type-lead text-ink-muted">
								I&apos;m a human-centered engineer most at home working closely with product and design
								to create interactive experiences as well as building alongside API, database, and AI
								engineers. In my free time I like playing music, drawing, reading, and staying active
								outdoors.
							</p>
						</div>

						<div className="flex items-center justify-between gap-6 pt-4">
							<Link href="/about" variant="text" arrow="right" className="text-base">
								Learn More About Me
							</Link>
							<Flash aria-hidden="true" className="w-16 h-16 shrink-0 opacity-85" />
						</div>
					</div>

					<div className="md:col-span-6 flex flex-col justify-between gap-8 md:pl-4 relative">
						<div className="space-y-5 relative z-10">
							<h2 className="type-display-md text-ink">
								<span className="font-bold">Design roots,</span>{' '}
								<span className="font-light text-ink-muted">systems craft</span>
							</h2>
							<p className="type-lead text-ink-muted">
								I&apos;m comfortable across every stage of the software development lifecycle, from
								early discovery, prototyping, and architecture through testing, deployment, and
								post-launch iteration. Partnering closely with QA, DevOps, accessibility specialists,
								and leadership keeps every release resilient, maintainable, and fast.
							</p>
						</div>

						<div className="flex items-center justify-between gap-6 pt-4 relative z-10">
							<Link href="/process" variant="text" arrow="right" className="text-base">
								Learn More About My Process
							</Link>
							<SolidBlob aria-hidden="true" className="w-16 h-16 shrink-0 opacity-85" />
						</div>
					</div>
				</EditorialGrid>
			</ScrollAnimation>
		</EditorialSection>
	)
}
