import { MetadataRoute } from 'next'
import { ORIGIN, PROJECTS_URL } from '@/utils/constants'
import { projects } from '@/data/projects'

export default function sitemap(): MetadataRoute.Sitemap {
	const staticRoutes: MetadataRoute.Sitemap = [
		{
			url: ORIGIN,
			lastModified: new Date(),
			changeFrequency: 'monthly',
			priority: 1,
		},
		{
			url: `${ORIGIN}${PROJECTS_URL}`,
			lastModified: new Date(),
			changeFrequency: 'monthly',
			priority: 0.9,
		},
		{
			url: `${ORIGIN}/about`,
			lastModified: new Date(),
			changeFrequency: 'yearly',
			priority: 0.8,
		},
		{
			url: `${ORIGIN}/process`,
			lastModified: new Date(),
			changeFrequency: 'yearly',
			priority: 0.8,
		},
		{
			url: `${ORIGIN}/resume`,
			lastModified: new Date(),
			changeFrequency: 'monthly',
			priority: 0.8,
		},
	]

	return [
		...staticRoutes,
		...projects.map(
			(project): MetadataRoute.Sitemap[number] => ({
				url: `${ORIGIN}${PROJECTS_URL}/${project.handle}`,
				lastModified: new Date(),
				changeFrequency: 'monthly',
				priority: project.tier === 'flagship' ? 0.9 : 0.7,
			})
		),
	]
}
