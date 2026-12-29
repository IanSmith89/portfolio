export type ContentTitleProps = {
	children: string
	center?: boolean
}

export default function ContentTitle({ children, center = false }: ContentTitleProps) {
	return (
		<h3 className={`font-medium tracking-tight text-2xl md:text-3xl text-ink mb-4 ${center ? 'text-center' : ''}`}>
			{children}
		</h3>
	)
}
