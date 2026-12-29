import React from 'react'

export type BadgeVariant = 'default' | 'accent' | 'orange'

export type BadgeProps = {
	children: React.ReactNode
	className?: string
	variant?: BadgeVariant
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
	default: 'border-line-strong bg-surface-card text-ink-muted',
	accent: 'border-accent/30 bg-accent-soft text-accent',
	orange: 'border-orange/45 bg-orange-50 text-orange-700 dark:border-orange/40 dark:bg-orange/15 dark:text-orange',
}

export default function Badge({ children, className = '', variant = 'default' }: BadgeProps) {
	return (
		<span
			className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium border ${VARIANT_CLASSES[variant]} ${className}`}
		>
			{children}
		</span>
	)
}
