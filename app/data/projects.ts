import rawProjects from './projects.json'
import type { Project } from '@/utils/types'

export const projects = rawProjects as Project[]

export const flagshipProjects = projects.filter((project) => project.tier === 'flagship')

export const secondaryProjects = projects.filter((project) => project.tier === 'secondary')

export function getProjectByHandle(handle: string): Project | undefined {
	return projects.find((project) => project.handle === handle)
}
