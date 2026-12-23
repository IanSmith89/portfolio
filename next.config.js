/** @type {import('next').NextConfig} */
const nextConfig = {
	async redirects() {
		return [
			{
				source: '/projects/starbucks-s4-apps',
				destination: '/projects/starbucks',
				permanent: true,
			},
			{
				source: '/projects/high-seas-portfolio',
				destination: '/projects/high-seas',
				permanent: true,
			},
		]
	},
}

module.exports = nextConfig
