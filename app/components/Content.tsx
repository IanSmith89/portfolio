import { Block, ContentBlock } from '@/utils/types'
import Markdown from './Markdown'
import ThemeImage from '@/lib/ThemeImage'
import ContentTitle from './ContentTitle'
import List from '@/lib/List'
import ImageComparison from './ImageComparison'
import ScrollAnimation from './ScrollAnimation'
import Link from '@/lib/Link'

export type ContentProps = {
	block: ContentBlock
}

export default function Content({ block }: ContentProps) {
	if (block.type === Block.TWO_COLUMN)
		return (
			<div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">
				<div>
					{block.content.col1.map((col1Content, i) => (
						<Content key={i} block={col1Content} />
					))}
				</div>
				<div>
					{block.content.col2.map((col2Content, j) => (
						<Content key={j} block={col2Content} />
					))}
				</div>
			</div>
		)

	return (
		<div className="mb-8 md:mb-12 last:mb-0">
			{block.title ? (
				<ContentTitle center={block.type === Block.IMAGE_BLOCKS || block.type === Block.IMAGE_COMPARE}>
					{block.title}
				</ContentTitle>
			) : null}
			<ScrollAnimation classNameInView="transition-all translate-y-0 duration-700">
				{block.type === Block.IMAGE_BLOCKS ? (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-6">
						{block.content.map(({ href, image, text, title }, i) => {
							const ImageComponent = (
								<div className="h-24 flex items-center justify-center mb-4">
									<ThemeImage
										alt={image.alt || ''}
										srcLight={image.src.light}
										srcDark={image.src?.dark}
										className="max-h-20 w-auto max-w-[180px] object-contain"
										width={image.width}
										height={image.height}
									/>
								</div>
							)

							return (
								<ScrollAnimation
									key={title + text}
									classNameInView={`transition-all translate-y-0 duration-700 delay-[${Math.min(i, 6) * 100}ms]`}
								>
									<div className="h-full p-6 rounded-[2px] border border-line bg-surface-card flex flex-col items-center text-center">
										{href ? (
											<Link
												href={href}
												target="_blank"
												rel="noopener noreferrer"
												className="hover:opacity-85 transition-opacity"
											>
												{ImageComponent}
											</Link>
										) : (
											ImageComponent
										)}
										<h4 className="text-base md:text-lg font-bold text-ink mb-2">{title}</h4>
										<Markdown className="text-center text-sm mb-0" text={text} />
									</div>
								</ScrollAnimation>
							)
						})}
					</div>
				) : null}

				{block.type === Block.TEXT ? block.content.map((p) => <Markdown key={p} text={p} />) : null}

				{block.type === Block.UNORDERED_LIST ? <List>{block.content}</List> : null}

				{block.type === Block.ORDERED_LIST ? <List ordered>{block.content}</List> : null}

				{block.type === Block.TEXT_IMAGE
					? block.content.map((c, i) => (
							<ScrollAnimation
								key={i}
								classNameInView={`transition-all translate-y-0 duration-700 delay-[${Math.min(i, 6) * 100}ms]`}
							>
								<div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center mb-12 md:mb-16 last:mb-0">
									<div className="md:col-span-5 lg:col-span-4 flex flex-col justify-center order-2 md:order-none">
										{c.text.map((p) => (
											<Markdown key={p} text={p} />
										))}
									</div>
									<div className="md:col-span-7 lg:col-span-8 order-1 md:order-none rounded-[2px] border border-line bg-surface-card overflow-hidden p-2 md:p-3">
										<ThemeImage
											alt={c.image.alt || ''}
											srcLight={c.image.src.light}
											srcDark={c.image.src?.dark}
											className="w-full h-auto"
											width={c.image.width}
											height={c.image.height}
										/>
									</div>
								</div>
							</ScrollAnimation>
						))
					: null}

				{block.type === Block.IMAGE_COMPARE ? <ImageComparison block={block} /> : null}
			</ScrollAnimation>
		</div>
	)
}
