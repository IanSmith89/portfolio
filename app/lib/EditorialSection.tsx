import React from 'react'

export type EditorialSurface = 'base' | 'alt' | 'card'
export type EditorialSpacing = 'none' | 'compact' | 'default' | 'spacious'

export type EditorialSectionProps = {
	id?: string
	surface?: EditorialSurface
	spacing?: EditorialSpacing
	fullHeight?: boolean
	bordered?: boolean
	className?: string
	innerClassName?: string
	children: React.ReactNode
}

const SURFACE_CLASSES: Record<EditorialSurface, string> = {
	base: 'bg-surface',
	alt: 'bg-surface-alt',
	card: 'bg-surface-card',
}

const SPACING_CLASSES: Record<EditorialSpacing, string> = {
	none: '',
	compact: 'py-12 md:py-16',
	default: 'py-16 md:py-24 lg:py-28',
	spacious: 'py-20 md:py-28 lg:py-36',
}

export default function EditorialSection({
	id,
	surface = 'base',
	spacing = 'default',
	fullHeight = false,
	bordered = true,
	className = '',
	innerClassName = '',
	children,
}: EditorialSectionProps) {
	return (
		<section
			id={id}
			className={[
				'relative w-full transition-colors scroll-mt-16',
				SURFACE_CLASSES[surface],
				SPACING_CLASSES[spacing],
				fullHeight ? 'min-h-[calc(100svh-4rem)] flex flex-col justify-center' : '',
				bordered ? 'border-b border-line' : '',
				className,
			]
				.filter(Boolean)
				.join(' ')}
		>
			<div className={`relative container ${innerClassName}`}>{children}</div>
		</section>
	)
}

export type SectionIndexProps = {
	number: string
	label: string
	className?: string
}

export function SectionIndex({ number, label, className = '' }: SectionIndexProps) {
	return (
		<div className={`inline-flex items-center gap-3 type-eyebrow text-ink-muted ${className}`}>
			<span className="text-accent font-medium">{number}</span>
			<span aria-hidden="true" className="w-6 h-px bg-line-strong" />
			<span>{label}</span>
		</div>
	)
}

export type EditorialGridProps = {
	className?: string
	children: React.ReactNode
}

export function EditorialGrid({ className = '', children }: EditorialGridProps) {
	return (
		<div className={`grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-8 lg:gap-x-12 ${className}`}>
			{children}
		</div>
	)
}
