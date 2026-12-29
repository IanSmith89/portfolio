import EditorialSection from '@/lib/EditorialSection'
import Link from '@/lib/Link'
import Flash from '@/lib/Flash'
import SolidBlob from '@/lib/SolidBlob'
import ScrollAnimation from './ScrollAnimation'

export default function IntroPreviewSection() {
	return (
		<>
			<EditorialSection id="overview" surface="base" spacing="default">
				<ScrollAnimation classNameInView="transition-all translate-y-0 duration-700">
					<div className="flex flex-col md:flex-row md:items-center justify-between gap-10 md:gap-16">
						<div className="max-w-2xl space-y-6">
							<h2 className="type-display-md font-medium text-ink">Hi there, I&apos;m Ian</h2>
							<div className="space-y-4">
								<p className="type-lead text-ink-muted">
									I&apos;m a human-centered engineer most at home working closely with product and
									design to create interactive experiences as well as building alongside API,
									database, and AI engineers.
								</p>
								<p className="type-lead text-ink-muted">
									In my free time I like playing music, drawing, reading, and staying active outdoors.
								</p>
							</div>
							<div className="pt-2">
								<Link href="/about" variant="text" arrow="right" className="text-base">
									Learn About Me
								</Link>
							</div>
						</div>

						<Flash aria-hidden="true" className="w-20 h-20 md:w-32 md:h-32 lg:w-40 lg:h-40 shrink-0 opacity-85" />
					</div>
				</ScrollAnimation>
			</EditorialSection>

			<EditorialSection id="process-preview" surface="alt" spacing="default">
				<ScrollAnimation classNameInView="transition-all translate-y-0 duration-700">
					<div className="flex flex-col md:flex-row md:items-center justify-between gap-10 md:gap-16">
						<div className="max-w-2xl space-y-6">
							<h2 className="type-display-md font-medium text-ink">Design roots + systems thinking</h2>
							<div className="space-y-4">
								<p className="type-lead text-ink-muted">
									I&apos;m comfortable across every stage of the software development lifecycle, from
									early discovery, prototyping, and architecture through testing, deployment, and
									post-launch iteration.
								</p>
								<p className="type-lead text-ink-muted">
									Partnering closely with QA, DevOps, accessibility specialists, and leadership keeps
									every release resilient, maintainable, and fast.
								</p>
							</div>
							<div className="pt-2">
								<Link href="/process" variant="text" arrow="right" className="text-base">
									Find Out About My Process
								</Link>
							</div>
						</div>

						<SolidBlob
							aria-hidden="true"
							className="w-20 h-20 md:w-32 md:h-32 lg:w-40 lg:h-40 shrink-0 opacity-85"
						/>
					</div>
				</ScrollAnimation>
			</EditorialSection>
		</>
	)
}
