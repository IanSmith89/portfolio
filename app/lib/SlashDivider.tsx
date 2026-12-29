export type SlashDividerProps = {
	className?: string
}

export default function SlashDivider({ className = '' }: SlashDividerProps) {
	return (
		<span aria-hidden="true" className={`font-light text-ink-muted/50 select-none ${className}`}>
			{'//'}
		</span>
	)
}
