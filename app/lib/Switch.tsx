export interface SwitchProps
	extends React.DetailedHTMLProps<Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>, HTMLInputElement> {
	label: string
}

export default function Switch({ id, label, onChange, ...rest }: SwitchProps) {
	const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
		if (e.key === 'Enter' && onChange)
			onChange({
				...e,
				currentTarget: {
					...e.currentTarget,
					checked: !e.currentTarget.checked,
				},
			} as unknown as React.ChangeEvent<HTMLInputElement>)
	}

	return (
		<>
			<input
				{...rest}
				type="checkbox"
				id={id}
				className="appearance-none relative block w-9 h-5 p-0 m-0 border border-line-strong rounded-full cursor-pointer bg-surface-alt checked:bg-surface-alt checked:bg-none hover:border-accent transition-colors

                focus:ring-0 focus:ring-transparent focus:ring-offset-0

                focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface

                before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:left-[2px] before:w-3.5 before:h-3.5 before:rounded-full before:bg-ink before:transition-transform before:duration-200 before:ease-in-out dark:before:translate-x-[16px] hover:before:bg-accent"
				onChange={onChange}
				onKeyDown={handleKeyDown}
			/>
			<label htmlFor={id} className="sr-only">
				{label}
			</label>
		</>
	)
}
