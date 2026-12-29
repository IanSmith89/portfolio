import NextLink, { LinkProps as NextLinkProps } from 'next/link'
import ForwardArrowIcon from '@/lib/ForwardArrowIcon'
import ExternalArrowIcon from '@/lib/ExternalArrowIcon'

export type LinkVariant = 'default' | 'text' | 'subtle'
export type LinkArrow = 'none' | 'right' | 'external'

export type LinkProps = NextLinkProps &
	Omit<React.ComponentPropsWithRef<'a'>, keyof NextLinkProps> & {
		arrow?: LinkArrow
		variant?: LinkVariant
	}

const VARIANT_CLASSES: Record<LinkVariant, string> = {
	default: '',
	text: 'group inline-flex items-center gap-1.5 font-medium text-ink underline underline-offset-4 decoration-line-strong hover:text-accent hover:decoration-accent transition-colors',
	subtle: 'group inline-flex items-center gap-1 text-sm font-medium text-ink-muted hover:text-accent transition-colors',
}

export default function Link({
	arrow = 'none',
	children,
	className = '',
	href,
	ref,
	variant = 'default',
	...rest
}: LinkProps) {
	const classes = [
		'outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
		VARIANT_CLASSES[variant],
		className,
	]
		.filter(Boolean)
		.join(' ')

	return (
		<NextLink ref={ref} href={href} className={classes} {...rest}>
			{children}
			{arrow === 'right' ? (
				<ForwardArrowIcon className="transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1" />
			) : null}
			{arrow === 'external' ? (
				<ExternalArrowIcon className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5" />
			) : null}
		</NextLink>
	)
}
