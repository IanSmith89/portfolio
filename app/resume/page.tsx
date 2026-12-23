import type { Metadata } from 'next'
import EditorialSection, { EditorialGrid } from '@/lib/EditorialSection'
import Button from '@/lib/Button'
import ExternalArrowIcon from '@/lib/ExternalArrowIcon'
import { CAREER_HISTORY, CERTIFICATES, EDUCATION, RESUME_SKILLS } from '@/data/career'
import { RESUME_GDRIVE_URL } from '@/utils/constants'

export const metadata: Metadata = {
	title: 'Resume',
	description:
		'Professional experience, skills, education, and downloadable PDF resume for Ian J. Smith, Human-Centered Engineering Leader.',
}

export default function ResumePage() {
	return (
		<>
			<EditorialSection surface="base" spacing="compact">
				<EditorialGrid className="items-end">
					<div className="md:col-span-8 space-y-5">
						<h1 className="type-display-xl text-ink">
							<span className="font-bold">Resume</span>
						</h1>
						<p className="type-lead text-ink-muted max-w-2xl">
							Human-Centered Engineering Leader based in Denver, CO. Focused on frontend architecture,
							design systems, interactive product interfaces, accessibility, and team leadership.
						</p>
					</div>
					<div className="md:col-span-4 flex md:justify-end">
						<Button
							href={RESUME_GDRIVE_URL}
							target="_blank"
							size="large"
							EndIcon={
								<ExternalArrowIcon className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
							}
						>
							Download
						</Button>
					</div>
				</EditorialGrid>
			</EditorialSection>

			<EditorialSection surface="alt" spacing="default">
				<div className="flex flex-col divide-y divide-line">
					{CAREER_HISTORY.map((entry) => (
						<div
							key={entry.company}
							className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 py-8 first:pt-0 last:pb-0"
						>
							<div className="md:col-span-3">
								<h3 className="text-xl md:text-2xl font-bold text-ink">{entry.company}</h3>
							</div>

							<div className="md:col-span-9 space-y-8">
								{entry.roles.map((role) => (
									<div key={`${entry.company}-${role.title}`} className="space-y-3">
										<div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
											<p className="text-base md:text-lg font-medium text-ink">{role.title}</p>
											<p className="type-eyebrow text-accent text-xs">
												{role.period} · {role.location}
											</p>
										</div>
										<ul className="space-y-2 text-sm md:text-base text-ink-muted leading-relaxed">
											{role.highlights.map((highlight) => (
												<li key={highlight} className="flex items-start gap-3">
													<span
														aria-hidden="true"
														className="mt-2.5 w-1.5 h-1.5 bg-line-strong shrink-0"
													/>
													<span>{highlight}</span>
												</li>
											))}
										</ul>
									</div>
								))}
							</div>
						</div>
					))}
				</div>
			</EditorialSection>

			<EditorialSection surface="base" spacing="default">
				<div className="space-y-10">
					<h2 className="type-display-md text-ink">
						<span className="font-bold">Skills</span>
					</h2>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{RESUME_SKILLS.map((group) => (
							<div
								key={group.category}
								className="p-6 rounded-[2px] bg-surface-card border border-line space-y-4"
							>
								<h3 className="text-lg font-bold text-ink border-b border-line pb-3">
									{group.category}
								</h3>
								<div className="flex flex-wrap gap-1.5">
									{group.items.map((skill) => (
										<span
											key={skill}
											className="text-xs px-2.5 py-1 rounded-[2px] bg-surface-alt border border-line text-ink/85"
										>
											{skill}
										</span>
									))}
								</div>
							</div>
						))}
					</div>
				</div>
			</EditorialSection>

			<EditorialSection surface="alt" spacing="default" bordered={false}>
				<div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
					<div className="md:col-span-5 flex flex-col gap-6">
						<h2 className="type-display-md text-ink">
							<span className="font-bold">Education</span>
						</h2>
						<div className="flex-1 flex flex-col gap-4">
							{EDUCATION.map((item) => (
								<div
									key={item.institution}
									className="flex-1 p-6 rounded-[2px] bg-surface-card border border-line space-y-2"
								>
									<p className="type-eyebrow text-accent text-xs">
										{item.period} · {item.location}
									</p>
									<h3 className="text-lg font-bold text-ink">{item.institution}</h3>
									<p className="text-sm text-ink-muted">{item.credential}</p>
								</div>
							))}
						</div>
					</div>

					<div className="md:col-span-7 flex flex-col gap-6">
						<h2 className="type-display-md text-ink">
							<span className="font-bold">Certificates</span>
						</h2>
						<div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5">
							{CERTIFICATES.map((cert) => (
								<div
									key={cert.institution}
									className="h-full p-6 rounded-[2px] bg-surface-card border border-line space-y-2"
								>
									<p className="type-eyebrow text-accent text-xs">
										{cert.period} · {cert.location}
									</p>
									<h3 className="text-lg font-bold text-ink">{cert.institution}</h3>
									<p className="text-sm text-ink-muted">{cert.credential}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</EditorialSection>
		</>
	)
}
