export type HamburgerIconProps = {
	isOpen: boolean
	className?: string
	width?: number
}

export default function HamburgerIcon({
	isOpen,
	className = 'w-7 h-6',
	width = 28,
}: HamburgerIconProps) {
	return (
		<svg
			aria-hidden="true"
			className={`hamburger-menu-icon ${isOpen ? 'is-open' : ''} ${className}`}
			xmlns="http://www.w3.org/2000/svg"
			width={width}
			viewBox="0 0 28 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="0.85"
			strokeLinecap="square"
			strokeLinejoin="miter"
			strokeMiterlimit="10"
		>
			<path
				className="hamburger-part hamburger-dome"
				pathLength={100}
				d="M 3 9.5 C 3 4.2 25 4.2 25 9.5 Z"
			/>
			<path
				className="hamburger-part hamburger-lettuce"
				pathLength={100}
				d="M 2 13 L 4.4 11.4 L 6.8 13 L 9.2 11.4 L 11.6 13 L 14 11.4 L 16.4 13 L 18.8 11.4 L 21.2 13 L 23.6 11.4 L 26 13"
			/>
			<line className="hamburger-part hamburger-patty" pathLength={100} x1="2.2" y1="15" x2="25.8" y2="15" />
			<path
				className="hamburger-part hamburger-base"
				pathLength={100}
				d="M 3.5 17.2 H 24.5 V 18 C 24.5 19.2 23.3 19.8 21.8 19.8 H 6.2 C 4.7 19.8 3.5 19.2 3.5 18 Z"
			/>
			<line
				className="hamburger-x hamburger-x1"
				pathLength={100}
				x1="7.5"
				y1="5.5"
				x2="20.5"
				y2="18.5"
				strokeWidth="0.95"
			/>
			<line
				className="hamburger-x hamburger-x2"
				pathLength={100}
				x1="20.5"
				y1="5.5"
				x2="7.5"
				y2="18.5"
				strokeWidth="0.95"
			/>
		</svg>
	)
}
