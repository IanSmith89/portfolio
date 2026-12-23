import EditorialSection from '@/lib/EditorialSection'
import Link from '@/lib/Link'
import ThemeImage from '@/lib/ThemeImage'
import Button from '@/lib/Button'
import ExternalArrowIcon from '@/lib/ExternalArrowIcon'
import ScrollAnimation from './ScrollAnimation'
import { COMPANY_LOGOS } from '@/data/career'
import { RESUME_GDRIVE_URL } from '@/utils/constants'

export default function ResumeSection() {
	return (
		<EditorialSection id="resume" surface="alt" spacing="default" bordered={false}>
			<ScrollAnimation classNameInView="transition-all translate-y-0 duration-700">
				<div className="flex flex-col gap-12 md:gap-16 items-center text-center">
					<h2 className="text-2xl md:text-3xl font-medium text-ink max-w-2xl leading-snug">
						I&apos;m grateful to have worked alongside amazing people at industry-leading, world-changing
						companies:
					</h2>

					<div className="w-full max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 lg:gap-x-16 gap-y-10 md:gap-y-12 items-center">
						{COMPANY_LOGOS.map((logo, i) => (
							<ScrollAnimation
								key={logo.href}
								classNameInView={`transition-all translate-y-0 duration-700 delay-[${i * 100}ms]`}
							>
								<Link
									className="flex items-center justify-center h-14 px-4 opacity-85 hover:opacity-100 transition-opacity"
									href={logo.href}
									target="_blank"
									rel="noopener noreferrer"
								>
									<ThemeImage
										alt={`${logo.name} logo`}
										srcLight={logo.light}
										srcDark={logo.dark}
										className="max-h-10 md:max-h-11 w-auto max-w-[210px] object-contain"
									/>
								</Link>
							</ScrollAnimation>
						))}
					</div>

					<ScrollAnimation classNameInView="transition-all translate-y-0 duration-700 delay-[500ms]">
						<div className="flex flex-wrap items-center justify-center gap-3">
							<Button href="/resume" size="large">
								View My Resume
							</Button>
							<Button
								href={RESUME_GDRIVE_URL}
								size="large"
								target="_blank"
								variant="outline"
								EndIcon={
									<ExternalArrowIcon className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
								}
							>
								Download
							</Button>
						</div>
					</ScrollAnimation>
				</div>
			</ScrollAnimation>
		</EditorialSection>
	)
}
