export default function DownArrowIcon({ className = '', width = 16 }) {
	return (
		<svg
			aria-hidden="true"
			className={`shrink-0 w-3.5 h-3.5 ${className}`}
			xmlns="http://www.w3.org/2000/svg"
			width={width}
			height={width}
			viewBox="0 0 16 16"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="square"
		>
			<path d="M8 2.5v10.5M3.5 8.5 8 13l4.5-4.5" />
		</svg>
	)
}
