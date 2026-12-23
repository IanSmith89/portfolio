import Markdown from '@/components/Markdown'
import ScrollAnimation from '@/components/ScrollAnimation'

export type ListProps = {
	children: string[]
	ordered?: boolean
}

export default function List({ children, ordered = false }: ListProps) {
	const listItems = children.map((li, i) => (
		<li key={li}>
			<ScrollAnimation classNameInView="transition-all translate-y-0 duration-700">
				<div className={ordered ? 'flex items-start gap-3' : ''}>
					{ordered ? (
						<div className="min-w-6 min-h-6 flex items-center justify-center rounded-[2px] bg-ink text-ink-inverse text-xs font-medium">
							{i + 1}
						</div>
					) : null}
					<Markdown text={li} />
				</div>
			</ScrollAnimation>
		</li>
	))

	if (ordered) return <ol className="mb-4 list-none [counter-reset:item]">{listItems}</ol>

	return <ul className="mb-4">{listItems}</ul>
}
