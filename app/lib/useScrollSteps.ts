'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'

function subscribeReducedMotion(callback: () => void) {
	if (typeof window === 'undefined') return () => {}
	const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
	mq.addEventListener('change', callback)
	return () => mq.removeEventListener('change', callback)
}

function getReducedMotionSnapshot() {
	if (typeof window === 'undefined') return false
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function usePrefersReducedMotion(): boolean {
	return useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false)
}

export type UseScrollStepsOptions = {
	count: number
	enabled?: boolean
	initialIndex?: number
}

export function useScrollSteps({ count, enabled = true, initialIndex = -1 }: UseScrollStepsOptions) {
	const [activeIndex, setActiveIndex] = useState<number>(initialIndex)
	const activeIndexRef = useRef<number>(initialIndex)
	const stepRefs = useRef<(HTMLElement | null)[]>([])

	const registerStep = useCallback(
		(index: number) => (node: HTMLElement | null) => {
			stepRefs.current[index] = node
		},
		[]
	)

	const selectStep = useCallback((nextIndex: number) => {
		if (nextIndex === activeIndexRef.current) return
		activeIndexRef.current = nextIndex
		setActiveIndex(nextIndex)
	}, [])

	useEffect(() => {
		if (!enabled || typeof window === 'undefined') return

		let rafId: number | null = null

		const updateActiveStep = () => {
			rafId = null
			const viewportHeight = window.innerHeight
			const viewportCenter = viewportHeight * 0.5
			let bestIndex = -1
			let bestDistance = Number.POSITIVE_INFINITY
			let currentDistance = Number.POSITIVE_INFINITY
			let anyInWindow = false

			for (let i = 0; i < count; i += 1) {
				const node = stepRefs.current[i]
				if (!node) continue
				const rect = node.getBoundingClientRect()

				// Check whether this step intersects the active viewport window
				if (rect.bottom > viewportHeight * 0.15 && rect.top < viewportHeight * 0.85) {
					anyInWindow = true
				}

				const nodeCenter = rect.top + rect.height * 0.5
				const distance = Math.abs(nodeCenter - viewportCenter)

				if (i === activeIndexRef.current) {
					currentDistance = distance
				}
				if (distance < bestDistance) {
					bestDistance = distance
					bestIndex = i
				}
			}

			if (!anyInWindow) {
				selectStep(-1)
				return
			}

			if (activeIndexRef.current === -1) {
				selectStep(bestIndex)
				return
			}

			// Small hysteresis deadband (28px) prevents flicker right at the seam between two items
			if (bestIndex !== activeIndexRef.current && bestDistance + 28 < currentDistance) {
				selectStep(bestIndex)
			}
		}

		const scheduleUpdate = () => {
			if (rafId !== null) return
			rafId = window.requestAnimationFrame(updateActiveStep)
		}

		updateActiveStep()
		window.addEventListener('scroll', scheduleUpdate, { passive: true })
		window.addEventListener('resize', scheduleUpdate, { passive: true })

		return () => {
			if (rafId !== null) window.cancelAnimationFrame(rafId)
			window.removeEventListener('scroll', scheduleUpdate)
			window.removeEventListener('resize', scheduleUpdate)
		}
	}, [count, enabled, selectStep])

	return {
		activeIndex,
		registerStep,
		selectStep,
	}
}
