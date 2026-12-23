import Link from '@/lib/Link'
import ReactMarkdown from 'react-markdown'

export type MarkdownProps = {
	className?: string
	text: string
}

export default function Markdown({ className = '', text }: MarkdownProps) {
	return (
		<ReactMarkdown
			components={{
				a({ children, href, target, ...rest }) {
					return (
						<Link
							{...rest}
							className={`font-normal text-ink underline underline-offset-4 decoration-line-strong hover:text-accent hover:decoration-accent transition-colors ${className}`}
							href={href || ''}
							target={href?.startsWith('http') ? '_blank' : target}
						>
							{children}
						</Link>
					)
				},
				p({ children, ...rest }) {
					return (
						<p {...rest} className={`prose font-normal text-ink/85 mb-4 leading-relaxed ${className}`}>
							{children}
						</p>
					)
				},
				strong({ children, ...rest }) {
					return (
						<strong {...rest} className={`prose font-semibold text-ink ${className}`}>
							{children}
						</strong>
					)
				},
			}}
		>
			{text}
		</ReactMarkdown>
	)
}
