export default function BackArrowIcon({ className = '' }) {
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
			<path d="M13.5 8H3M7.5 3.5 3 8l4.5 4.5" />
		</svg>
	)
}
