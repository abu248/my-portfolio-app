import { useEffect, useState } from "react";
import { FaCode, FaLaptopCode, FaMobileAlt, FaRocket, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Home() {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		setIsVisible(true);
	}, []);

	const skills = [
		{ name: "React", icon: <FaCode />, color: "from-blue-500 to-cyan-500" },
		{ name: "JavaScript", icon: <FaLaptopCode />, color: "from-yellow-500 to-orange-500" },
		{ name: "Tailwind CSS", icon: <FaMobileAlt />, color: "from-teal-500 to-green-500" },
		{ name: "Node.js", icon: <FaRocket />, color: "from-purple-500 to-pink-500" },
	];

	const projects = [
		{
			title: "E-Commerce Platform",
			description: "Full-stack e-commerce solution with payment integration",
			tech: "React, Node.js, MongoDB",
			image: "🛒",
		},
		{
			title: "Task Management App",
			description: "Collaborative task management with real-time updates",
			tech: "React, Firebase, Tailwind",
			image: "📋",
		},
		{
			title: "Portfolio Website",
			description: "Modern responsive portfolio with animations",
			tech: "React, Tailwind CSS",
			image: "💼",
		},
	];

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
			{/* Hero Section */}
			<section className="container mx-auto px-4 py-20">
				<div className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
					<div className="inline-block mb-6 animate-bounce">
						<div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-6xl animate-pulse">
							👨‍💻
						</div>
					</div>
					<h1 className="text-6xl md:text-7xl font-bold text-white mb-4 animate-fade-in">
						<span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
							John Doe
						</span>
					</h1>
					<p className="text-2xl md:text-3xl text-gray-300 mb-6 animate-slide-up">
						Full Stack Developer & UI/UX Designer
					</p>
					<p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8 animate-slide-up-delay">
						Passionate about creating beautiful, functional, and user-friendly web experiences.
						Transforming ideas into digital reality with modern technologies.
					</p>
					<div className="flex justify-center gap-4 flex-wrap animate-fade-in-delay">
						<a href="https://github.com" target="_blank" rel="noopener noreferrer" 
							className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-all duration-300 transform hover:scale-110 flex items-center gap-2">
							<FaGithub /> GitHub
						</a>
						<a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
							className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-110 flex items-center gap-2">
							<FaLinkedin /> LinkedIn
						</a>
						<a href="mailto:contact@example.com"
							className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-110 flex items-center gap-2">
							<FaEnvelope /> Contact
						</a>
					</div>
				</div>
			</section>

			{/* Skills Section */}
			<section className="container mx-auto px-4 py-16">
				<h2 className="text-4xl font-bold text-center text-white mb-12 animate-fade-in">
					Skills & Technologies
				</h2>
				<div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
					{skills.map((skill, index) => (
						<div
							key={index}
							className={`group relative p-6 rounded-xl bg-gradient-to-br ${skill.color} transform transition-all duration-500 hover:scale-110 hover:rotate-3 animate-float`}
							style={{ animationDelay: `${index * 0.1}s` }}
						>
							<div className="text-4xl mb-3 text-white">{skill.icon}</div>
							<h3 className="text-white font-semibold">{skill.name}</h3>
							<div className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
						</div>
					))}
				</div>
			</section>

			{/* Projects Section */}
			<section className="container mx-auto px-4 py-16">
				<h2 className="text-4xl font-bold text-center text-white mb-12 animate-fade-in">
					Featured Projects
				</h2>
				<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
					{projects.map((project, index) => (
						<div
							key={index}
							className="group relative bg-gray-800 rounded-xl p-6 transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-slide-up"
							style={{ animationDelay: `${index * 0.2}s` }}
						>
							<div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
								{project.image}
							</div>
							<h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
							<p className="text-gray-400 mb-4">{project.description}</p>
							<p className="text-sm text-purple-400 font-semibold">{project.tech}</p>
							<div className="absolute inset-0 rounded-xl border-2 border-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
						</div>
					))}
				</div>
			</section>

			{/* Stats Section */}
			<section className="container mx-auto px-4 py-16">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
					{[
						{ number: "50+", label: "Projects" },
						{ number: "30+", label: "Clients" },
						{ number: "5+", label: "Years Experience" },
						{ number: "100%", label: "Satisfaction" },
					].map((stat, index) => (
						<div
							key={index}
							className="text-center p-6 bg-gray-800 rounded-xl transform transition-all duration-500 hover:scale-110 animate-pulse"
							style={{ animationDelay: `${index * 0.1}s` }}
						>
							<div className="text-4xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text mb-2">
								{stat.number}
							</div>
							<div className="text-gray-400">{stat.label}</div>
						</div>
					))}
				</div>
			</section>
		</div>
	);
}

export default Home;
