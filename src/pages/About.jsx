import { FaCode, FaGraduationCap, FaAward, FaHeart } from "react-icons/fa";

function About() {
	const experiences = [
		{
			year: "2022 - Present",
			role: "Senior Full Stack Developer",
			company: "Tech Innovations Inc.",
			description: "Leading development of scalable web applications using React and Node.js",
		},
		{
			year: "2020 - 2022",
			role: "Frontend Developer",
			company: "Digital Solutions",
			description: "Built responsive user interfaces and improved user experience across multiple projects",
		},
		{
			year: "2018 - 2020",
			role: "Junior Developer",
			company: "Startup Hub",
			description: "Developed and maintained web applications, learned modern frameworks and best practices",
		},
	];

	const education = [
		{
			degree: "Bachelor of Science in Computer Science",
			school: "University of Technology",
			year: "2018",
		},
		{
			degree: "Full Stack Web Development Bootcamp",
			school: "Code Academy",
			year: "2019",
		},
	];

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-20">
			<div className="container mx-auto px-4">
				{/* Header */}
				<div className="text-center mb-16 animate-fade-in">
					<h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
						<span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
							About Me
						</span>
					</h1>
					<div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
				</div>

				{/* About Content */}
				<div className="max-w-4xl mx-auto">
					<div className="bg-gray-800 rounded-2xl p-8 mb-12 transform transition-all duration-500 hover:scale-105 animate-slide-up">
						<div className="flex items-center gap-4 mb-6">
							<div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-4xl animate-pulse">
								👨‍💻
							</div>
							<div>
								<h2 className="text-3xl font-bold text-white">Hello, I'm John Doe</h2>
								<p className="text-gray-400">Full Stack Developer</p>
							</div>
						</div>
						<p className="text-gray-300 text-lg leading-relaxed mb-4">
							I'm a passionate full-stack developer with over 5 years of experience creating
							digital solutions that make a difference. My journey in web development started
							with a curiosity about how websites work, and it has evolved into a career focused
							on building beautiful, functional, and user-centered applications.
						</p>
						<p className="text-gray-300 text-lg leading-relaxed">
							When I'm not coding, you can find me exploring new technologies, contributing to
							open-source projects, or sharing knowledge with the developer community. I believe
							in continuous learning and staying updated with the latest trends in web development.
						</p>
					</div>

					{/* Experience */}
					<div className="mb-12 animate-fade-in-delay">
						<h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
							<FaCode className="text-blue-400" /> Experience
						</h2>
						<div className="space-y-6">
							{experiences.map((exp, index) => (
								<div
									key={index}
									className="bg-gray-800 rounded-xl p-6 transform transition-all duration-500 hover:scale-105 hover:border-l-4 hover:border-blue-500 border-l-4 border-transparent animate-slide-up"
									style={{ animationDelay: `${index * 0.1}s` }}
								>
									<div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
										<div>
											<h3 className="text-xl font-bold text-white">{exp.role}</h3>
											<p className="text-blue-400 font-semibold">{exp.company}</p>
										</div>
										<span className="text-gray-400 text-sm mt-2 md:mt-0">{exp.year}</span>
									</div>
									<p className="text-gray-300">{exp.description}</p>
								</div>
							))}
						</div>
					</div>

					{/* Education */}
					<div className="mb-12 animate-fade-in-delay">
						<h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
							<FaGraduationCap className="text-cyan-400" /> Education
						</h2>
						<div className="grid md:grid-cols-2 gap-6">
							{education.map((edu, index) => (
								<div
									key={index}
									className="bg-gray-800 rounded-xl p-6 transform transition-all duration-500 hover:scale-105 animate-float"
									style={{ animationDelay: `${index * 0.1}s` }}
								>
									<h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
									<p className="text-cyan-400 font-semibold mb-1">{edu.school}</p>
									<p className="text-gray-400 text-sm">{edu.year}</p>
								</div>
							))}
						</div>
					</div>

					{/* Interests */}
					<div className="animate-fade-in-delay">
						<h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
							<FaHeart className="text-pink-400" /> Interests & Hobbies
						</h2>
						<div className="flex flex-wrap gap-4">
							{["Web Development", "UI/UX Design", "Open Source", "Photography", "Traveling", "Reading"].map((interest, index) => (
								<span
									key={index}
									className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full text-white font-semibold transform transition-all duration-300 hover:scale-110 hover:shadow-lg animate-pulse"
									style={{ animationDelay: `${index * 0.1}s` }}
								>
									{interest}
								</span>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default About;
