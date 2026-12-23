export default function ExternalArrowIcon({ className = '' }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			className={`shrink-0 w-3.5 h-3.5 ${className}`}
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 16 16"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="square"
		>
			<path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
		</svg>
	)
}
