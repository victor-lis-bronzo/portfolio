import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	// The museum was first released at /museum, before it became the home page.
	async redirects() {
		return [{ source: "/museum", destination: "/", permanent: true }];
	},
};

export default nextConfig;
