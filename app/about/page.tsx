import type { Metadata } from 'next'
import Image from 'next/image'
import EditorialSection, { EditorialGrid } from '@/lib/EditorialSection'
import Circle from '@/lib/Circle'
import Flash from '@/lib/Flash'
import Button from '@/lib/Button'
import me from '@public/me.png'

export const metadata: Metadata = {
	title: 'About Me',
	description:
		'Background and personal interests of Ian J. Smith, a human-centered frontend and design engineer in Denver, CO.',
}

const INTERESTS = [
	{
		title: 'Design Roots',
		body: 'My career began in graphic design, print, and visual composition. That foundation still shapes how I approach spacing, hierarchy, and interaction details in code.',
	},
	{
		title: 'Music & Creative Making',
		body: 'Big fan of ska, listening to and making music, drawing, reading, and building with Lego whenever I need a tactile break from screens.',
	},
	{
		title: 'Life in Denver',
		body: 'Most weekends you will find me outdoors in Colorado, cooking for friends and family, or hanging out at home in Denver with my wife, dog, and cat.',
	},
]

export default function AboutPage() {
	return (
		<>
			<EditorialSection surface="base" spacing="default" className="overflow-hidden">
				<EditorialGrid className="items-end">
					<div className="md:col-span-7 space-y-6 pb-4">
						<div className="flex items-center gap-4">
							<Flash aria-hidden="true" className="w-10 h-10 shrink-0" />
							<span className="type-eyebrow text-ink-muted">Denver, Colorado</span>
						</div>

						<h1 className="type-display-xl text-ink">
							<span className="font-bold">Hi there,</span>{' '}
							<span className="font-light text-ink-muted">I&apos;m Ian.</span>
						</h1>

						<div className="space-y-4 max-w-2xl">
							<p className="type-lead text-ink">
								I&apos;m a human-centered engineer most at home working closely with product and design
								to create interactive experiences as well as building alongside API, database, and AI
								engineers.
							</p>
							<p className="text-base text-ink-muted leading-relaxed">
								My background in graphic design directly influences how I solve technical problems. I
								love taking complex workflows and turning them into clear, responsive, and enjoyable
								software.
							</p>
							<p className="text-base text-ink-muted leading-relaxed">
								Over the years I&apos;ve worked alongside thoughtful people at design agencies,
								consulting groups, high-growth startups, and Fortune 500 companies across education,
								e-commerce, retail, aerospace, cloud gaming, real estate, biotechnology, and public
								health.
							</p>
						</div>

						<div className="flex flex-wrap gap-3 pt-2">
							<Button href="/projects" size="large">
								Explore My Work
							</Button>
							<Button href="/resume" size="large" variant="outline">
								View My Resume
							</Button>
						</div>
					</div>

					<div className="md:col-span-5">
						<div className="relative aspect-[83/140] max-h-[540px] w-full max-w-sm mx-auto md:mx-0 md:ml-auto -mb-16 md:-mb-24 lg:-mb-28">
							<Circle
								aria-hidden="true"
								className="absolute top-[7%] left-1/2 -translate-x-1/2 w-[42%]"
								circleClassName="fill-orange dark:fill-yellow"
							/>
							<Image
								alt="Portrait of Ian J. Smith"
								src={me}
								className="object-contain object-bottom"
								fill
								preload
								sizes="(max-width: 768px) 80vw, 40vw"
							/>
						</div>
					</div>
				</EditorialGrid>
			</EditorialSection>

			<EditorialSection surface="alt" spacing="default" bordered={false}>
				<div className="space-y-10">
					<h2 className="type-display-md text-ink">
						<span className="font-bold">Outside</span>{' '}
						<span className="font-light text-ink-muted">the Editor</span>
					</h2>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{INTERESTS.map((interest) => (
							<div
								key={interest.title}
								className="p-6 rounded-[2px] bg-surface-card border border-line space-y-3"
							>
								<h3 className="text-xl font-bold text-ink">{interest.title}</h3>
								<p className="text-sm md:text-base text-ink-muted leading-relaxed">{interest.body}</p>
							</div>
						))}
					</div>
				</div>
			</EditorialSection>
		</>
	)
}
