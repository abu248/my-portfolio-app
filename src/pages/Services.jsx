import { FaCode, FaPalette, FaMobileAlt, FaSearch, FaRocket, FaCog } from "react-icons/fa";

function Services() {
	const services = [
		{
			icon: <FaCode />,
			title: "Web Development",
			description: "Custom web applications built with modern frameworks like React, Vue, and Next.js. Responsive, fast, and scalable solutions.",
			features: ["React/Next.js", "RESTful APIs", "Responsive Design", "Performance Optimization"],
			color: "from-blue-500 to-cyan-500",
		},
		{
			icon: <FaPalette />,
			title: "UI/UX Design",
			description: "Beautiful and intuitive user interfaces designed with user experience in mind. From wireframes to pixel-perfect designs.",
			features: ["Figma/Adobe XD", "User Research", "Prototyping", "Design Systems"],
			color: "from-purple-500 to-pink-500",
		},
		{
			icon: <FaMobileAlt />,
			title: "Mobile Development",
			description: "Cross-platform mobile applications using React Native. Native performance with shared codebase.",
			features: ["React Native", "iOS & Android", "App Store Deployment", "Push Notifications"],
			color: "from-green-500 to-teal-500",
		},
		{
			icon: <FaRocket />,
			title: "Backend Development",
			description: "Robust server-side solutions with Node.js, Express, and databases. RESTful APIs and microservices architecture.",
			features: ["Node.js/Express", "MongoDB/PostgreSQL", "API Development", "Cloud Deployment"],
			color: "from-orange-500 to-red-500",
		},
		{
			icon: <FaSearch />,
			title: "SEO Optimization",
			description: "Improve your website's visibility and ranking on search engines. Technical SEO and content optimization.",
			features: ["Technical SEO", "Content Strategy", "Analytics", "Performance"],
			color: "from-yellow-500 to-orange-500",
		},
		{
			icon: <FaCog />,
			title: "Maintenance & Support",
			description: "Ongoing maintenance, updates, and support for your applications. Keep your projects running smoothly.",
			features: ["Bug Fixes", "Updates", "Security Patches", "24/7 Support"],
			color: "from-indigo-500 to-purple-500",
		},
	];

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-900 py-20">
			<div className="container mx-auto px-4">
				{/* Header */}
				<div className="text-center mb-16 animate-fade-in">
					<h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
						<span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
							My Services
						</span>
					</h1>
					<p className="text-xl text-gray-400 max-w-2xl mx-auto">
						Comprehensive solutions to bring your digital ideas to life
					</p>
					<div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full"></div>
				</div>

				{/* Services Grid */}
				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
					{services.map((service, index) => (
						<div
							key={index}
							className="group relative bg-gray-800 rounded-2xl p-8 transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-slide-up"
							style={{ animationDelay: `${index * 0.1}s` }}
						>
							{/* Icon */}
							<div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-3xl text-white mb-6 transform group-hover:rotate-12 transition-transform duration-300`}>
								{service.icon}
							</div>

							{/* Content */}
							<h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
							<p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>

							{/* Features */}
							<ul className="space-y-2 mb-6">
								{service.features.map((feature, idx) => (
									<li key={idx} className="flex items-center gap-2 text-gray-300">
										<span className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color}`}></span>
										{feature}
									</li>
								))}
							</ul>

							{/* Hover Effect Border */}
							<div className={`absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gradient-to-r group-hover:${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

							{/* Gradient Overlay on Hover */}
							<div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
						</div>
					))}
				</div>

				{/* CTA Section */}
				<div className="text-center mt-16 animate-fade-in-delay">
					<div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-12 max-w-3xl mx-auto transform transition-all duration-500 hover:scale-105">
						<h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
						<p className="text-gray-200 mb-8 text-lg">
							Let's work together to bring your vision to life. Get in touch and let's discuss your project.
						</p>
						<a
							href="/contact"
							className="inline-block px-8 py-4 bg-white text-indigo-600 rounded-lg font-semibold transform transition-all duration-300 hover:scale-110 hover:shadow-xl"
						>
							Get In Touch
						</a>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Services;
