import FormLabel from './FormLabel'

export interface InputProps extends React.ComponentPropsWithRef<'input'> {
	error?: boolean
	helperText?: string
	label?: string
}

export default function Input({
	className,
	error,
	helperText,
	label,
	name,
	ref,
	required,
	type,
	...rest
}: InputProps) {
	const borderClasses = error
		? 'border-red focus:border-red focus:ring-1 focus:ring-red'
		: 'border-line-strong focus:border-accent focus:ring-1 focus:ring-accent'

	return type === 'hidden' ? (
		<input ref={ref} name={name} type={type} {...rest} />
	) : (
		<div className={`w-full mb-3.5 ${className ?? ''}`}>
			<FormLabel htmlFor={name}>{label}</FormLabel>
			<div className="relative">
				<input
					ref={ref}
					{...rest}
					aria-describedby={`${name}-helper`}
					className={`h-9 px-3 block w-full rounded-[2px] text-sm bg-surface text-ink placeholder:text-ink-muted/60 border focus:outline-none transition-colors ${borderClasses}`}
					id={name}
					name={name}
					type={type}
				/>
				{error ? (
					<div className="absolute inset-y-0 end-0 flex items-center pointer-events-none pe-3">
						<svg
							className="flex-shrink-0 h-4 w-4 text-red"
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<circle cx="12" cy="12" r="10" />
							<line x1="12" x2="12" y1="8" y2="12" />
							<line x1="12" x2="12.01" y1="16" y2="16" />
						</svg>
					</div>
				) : null}
			</div>
			{helperText ? (
				<p
					className={`text-xs mt-1 ${
						error ? 'text-red-700 dark:text-red-300' : 'text-ink-muted'
					}`}
					id={`${name}-helper`}
				>
					{helperText}
				</p>
			) : null}
		</div>
	)
}
