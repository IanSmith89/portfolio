'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function ScrollManager() {
	const pathname = usePathname()

	useEffect(() => {
		if (!window.location.hash) {
			window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
		}
	}, [pathname])

	useEffect(() => {
		const handleAnchorClick = (event: MouseEvent) => {
			const target = event.target as HTMLElement | null
			const anchor = target?.closest('a[href]') as HTMLAnchorElement | null
			if (!anchor) return

			const href = anchor.getAttribute('href')
			if (!href) return

			const hashIndex = href.indexOf('#')
			if (hashIndex === -1) return

			const targetPath = href.slice(0, hashIndex)
			const hashId = href.slice(hashIndex + 1)
			if (!hashId) return

			const isSamePage = targetPath === '' || targetPath === window.location.pathname
			if (!isSamePage) return

			const destination = document.getElementById(hashId)
			if (!destination) return

			event.preventDefault()
			const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
			destination.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
			window.history.pushState(null, '', `#${hashId}`)
		}

		document.addEventListener('click', handleAnchorClick)
		return () => document.removeEventListener('click', handleAnchorClick)
	}, [])

	return null
}
