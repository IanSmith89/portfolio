import Image from 'next/image'
import GridLines from '@/lib/GridLines'
import Blob from '@/lib/Blob'
import Flash from '@/lib/Flash'
import LinedBlob from '@/lib/LinedBlob'
import Circle from '@/lib/Circle'
import TiltImage from '@/lib/TiltImage'
import ThemeImage from '@/lib/ThemeImage'
import Button from '@/lib/Button'
import DownArrowIcon from '@/lib/DownArrowIcon'

import macbookLight from '@public/macbook_light.png'
import macbookDark from '@public/macbook_dark.png'
import housePlantTall from '@public/house-plant-tall.svg'
import housePlantShort from '@public/house-plant-short.svg'
import eye from '@public/eye.png'
import boot from '@public/boot.png'
import guitar from '@public/guitar.png'
import sunglasses from '@public/sunglasses.png'
import mouth from '@public/mouth.png'
import microphone from '@public/microphone.png'
import arm from '@public/arm.png'
import knight from '@public/knight.png'
import snowboard from '@public/snowboard.png'
import keyboard from '@public/keyboard.png'
import stickman from '@public/stickman.png'
import spatula from '@public/spatula.png'
import me from '@public/me.png'

export default function LandingSection() {
	return (
		<section className="relative w-full min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-72px)] bg-surface border-b border-line transition-colors overflow-hidden flex flex-col">
			<div className="relative flex-1 w-full flex flex-col justify-between md:block">
				{/* Oversized hero text positioned high on the left over the collage */}
				<div className="relative md:absolute md:inset-0 z-20 pointer-events-none flex items-start">
					<div className="container pt-8 pb-8 md:pt-12 lg:pt-12 md:pb-12">
						<div className="pointer-events-auto max-w-full md:max-w-[82%] lg:max-w-[68%] flex flex-col gap-7 md:gap-8">
							<h1 className="text-[clamp(2.65rem,min(7.8vw,13.2vh),8.25rem)] lg:text-[clamp(3.25rem,min(7.6vw,10.2vh),7.75rem)] leading-[1.02] tracking-[-0.035em] text-ink drop-shadow-[0_2px_20px_var(--surface-base)]">
								<span className="md:block">
									<span className="lg:block font-bold">Ian J. Smith</span>{' '}
									<span className="lg:block font-light text-ink/75">is a</span>
								</span>{' '}
								<span className="md:block font-bold">
									<span className="lg:block">human-</span>
									<span className="lg:block">centered</span>
								</span>{' '}
								<span className="md:block font-bold">engineer</span>{' '}
								<span className="md:block font-light text-ink/75">in Denver.</span>
							</h1>
							<div className="hidden md:flex flex-wrap items-center gap-3">
								<Button
									href="#overview"
									size="large"
									EndIcon={
										<DownArrowIcon className="w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
									}
								>
									Explore More
								</Button>
							</div>
						</div>
					</div>
				</div>

				{/* Soft directional readability veil behind left overlay text on md+ */}
				<div
					aria-hidden="true"
					className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-[68%] bg-gradient-to-r from-surface via-surface/80 to-transparent z-10"
				/>

				{/* Oversized collage anchored flush to the lower-right corner on md+ */}
				<div className="md:absolute md:bottom-0 md:right-0 w-full max-w-[560px] mx-auto px-4 md:p-0 md:max-w-none md:w-[min(86vh,64vw)] xl:w-[min(90vh,58vw)]">
					<div className="relative w-full aspect-square">
						<GridLines className="absolute top-[11%] left-[11%] w-[78%]" />
						<TiltImage
							className="absolute top-[15.5%] left-[19%] w-[21.12%]"
							imageProps={{
								preload: true,
								src: eye,
							}}
						/>
						<Blob className="absolute top-[9%] left-[7.4%] w-[49.2%]" />
						<Flash className="absolute top-[1.06%] left-[38.5%] w-[43.3%]" />
						<TiltImage
							className="absolute top-[80%] left-[16%] w-[21%]"
							imageProps={{
								className: 'filter grayscale dark:invert',
								preload: true,
								src: keyboard,
							}}
						/>
						<Circle
							className="absolute top-[63.2%] left-[20.3%] w-[28.6%]"
							circleClassName="fill-red/70 dark:fill-red/50 mix-blend-hard-light"
						/>
						<TiltImage
							className="absolute top-[29.45%] left-[31.23%] h-[34.2%] w-auto"
							imageProps={{
								className: 'h-full w-auto filter grayscale dark:invert',
								preload: true,
								src: knight,
							}}
						/>
						<TiltImage
							className="absolute top-[20%] left-[27%] h-[60%]"
							imageProps={{
								className: 'h-full w-auto',
								preload: true,
								src: snowboard,
							}}
						/>
						<TiltImage
							className="absolute top-[34%] left-[5.06%] w-[22.8%]"
							imageProps={{
								className: 'filter grayscale',
								preload: true,
								src: microphone,
							}}
						/>
						<TiltImage
							className="absolute top-[38%] left-[19.77%] h-[32.18%]"
							imageProps={{
								className: 'h-full w-auto',
								preload: true,
								src: arm,
							}}
						/>
						<LinedBlob className="absolute top-[22%] left-[17.45%] w-[75.4%]" />
						<ThemeImage
							preload
							alt=""
							srcLight={macbookLight}
							srcDark={macbookDark}
							className="absolute top-[22.23%] left-[5%] w-[90%]"
						/>
						<Image preload alt="" src={me} className="absolute top-[31%] left-[52%] h-[69%] w-auto" />
						<Circle
							className="absolute top-[36.45%] left-[63.77%] w-[15.2%]"
							circleClassName="fill-orange dark:fill-yellow"
						/>
						<TiltImage
							className="absolute top-[54.37%] left-[5.18%] h-[19.54%]"
							imageProps={{
								className: 'h-full w-auto',
								preload: true,
								src: stickman,
							}}
						/>
						<TiltImage
							className="absolute top-[49.14%] left-[88%] h-[23.22%]"
							imageProps={{
								className: 'h-full w-auto',
								preload: true,
								src: spatula,
							}}
						/>
						<TiltImage
							className="absolute top-[25.12%] left-[45.94%] w-[8.17%]"
							imageProps={{
								preload: true,
								src: sunglasses,
							}}
						/>
						<TiltImage
							className="absolute top-[29%] left-[47.17%] w-[5.71%]"
							imageProps={{
								preload: true,
								src: mouth,
							}}
						/>
						<TiltImage
							className="absolute top-[13.42%] left-[42.46%] w-[10.32%]"
							imageProps={{
								preload: true,
								src: boot,
							}}
						/>
						<TiltImage
							className="absolute top-[7.83%] left-[53.35%] w-[41.6%]"
							imageProps={{
								preload: true,
								src: guitar,
							}}
						/>
						<TiltImage
							className="absolute top-0 left-[11.35%] w-[16%]"
							imageProps={{
								preload: true,
								src: housePlantTall,
							}}
						/>
						<TiltImage
							className="absolute top-[75.74%] left-[36.64%] w-[10%]"
							imageProps={{
								preload: true,
								src: housePlantShort,
							}}
						/>
					</div>
				</div>
			</div>
		</section>
	)
}
