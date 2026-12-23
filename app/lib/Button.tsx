'use client'

import Link from '@/lib/Link'
import { useMemo } from 'react'

export interface ButtonProps
	extends React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
	EndIcon?: React.ReactNode
	href?: string
	size?: 'small' | 'medium' | 'large'
	StartIcon?: React.ReactNode
	target?: '_blank' | '_parent' | '_self' | '_top'
	variant?: 'solid' | 'accent' | 'outline' | 'ghost' | 'link'
}

export default function Button({
	children,
	className = '',
	EndIcon,
	href = '',
	size = 'medium',
	StartIcon,
	target = '_self',
	variant = 'solid',
	...rest
}: ButtonProps) {
	const isLink = Boolean(href)
	const buttonClasses = useMemo<string>(() => {
		let classes =
			'group transition-colors inline-flex items-center justify-center gap-x-2 font-medium border disabled:opacity-50 disabled:pointer-events-none cursor-pointer'

		if (variant !== 'link') classes += ' rounded-[2px]'

		if (!isLink)
			classes +=
				' outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

		if (variant === 'accent')
			classes += ' border-accent bg-accent text-accent-ink hover:bg-accent-hover hover:border-accent-hover'
		else if (variant === 'outline')
			classes +=
				' border-line-strong bg-surface-card text-ink hover:border-accent hover:text-accent'
		else if (variant === 'ghost') classes += ' border-transparent bg-transparent text-ink hover:bg-line'
		else if (variant === 'link')
			classes +=
				' border-transparent px-0 py-0 text-ink underline underline-offset-4 decoration-line-strong hover:text-accent hover:decoration-accent'
		else
			classes +=
				' border-ink bg-ink text-ink-inverse hover:bg-accent hover:border-accent hover:text-accent-ink'

		if (variant !== 'link') {
			if (size === 'small') classes += ' h-8 text-xs px-3'
			else if (size === 'large') classes += ' h-10 text-sm px-5'
			else classes += ' h-9 text-sm px-4'
		}

		if (className) classes += ` ${className}`

		return classes
	}, [className, isLink, size, variant])

	const buttonContent = (
		<>
			{StartIcon ? <span className="shrink-0">{StartIcon}</span> : null}
			{children}
			{EndIcon ? <span className="shrink-0">{EndIcon}</span> : null}
		</>
	)

	if (isLink)
		return (
			<Link className={buttonClasses} href={href} target={target}>
				{buttonContent}
			</Link>
		)

	return (
		<button className={buttonClasses} {...rest}>
			{buttonContent}
		</button>
	)
}
