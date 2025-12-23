import { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTwitter, FaPaperPlane } from "react-icons/fa";

function Contact() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		subject: "",
		message: "",
	});

	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsSubmitting(true);

		// Simulate form submission
		setTimeout(() => {
			alert("Thank you for your message! I'll get back to you soon.");
			setFormData({ name: "", email: "", subject: "", message: "" });
			setIsSubmitting(false);
		}, 1000);
	};

	const contactInfo = [
		{
			icon: <FaEnvelope />,
			title: "Email",
			value: "contact@johndoe.com",
			link: "mailto:contact@johndoe.com",
			color: "from-red-500 to-pink-500",
		},
		{
			icon: <FaPhone />,
			title: "Phone",
			value: "+1 (555) 123-4567",
			link: "tel:+15551234567",
			color: "from-green-500 to-teal-500",
		},
		{
			icon: <FaMapMarkerAlt />,
			title: "Location",
			value: "San Francisco, CA",
			link: "#",
			color: "from-blue-500 to-cyan-500",
		},
	];

	const socialLinks = [
		{ icon: <FaLinkedin />, link: "https://linkedin.com", color: "from-blue-600 to-blue-700" },
		{ icon: <FaGithub />, link: "https://github.com", color: "from-gray-700 to-gray-800" },
		{ icon: <FaTwitter />, link: "https://twitter.com", color: "from-sky-500 to-sky-600" },
		{ icon: <FaEnvelope />, link: "mailto:contact@johndoe.com", color: "from-red-500 to-pink-500" },
	];

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-pink-900 to-gray-900 py-20">
			<div className="container mx-auto px-4">
				{/* Header */}
				<div className="text-center mb-16 animate-fade-in">
					<h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
						<span className="bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">
							Get In Touch
						</span>
					</h1>
					<p className="text-xl text-gray-400 max-w-2xl mx-auto">
						Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
					</p>
					<div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-red-500 mx-auto mt-4 rounded-full"></div>
				</div>

				<div className="max-w-6xl mx-auto">
					<div className="grid md:grid-cols-2 gap-12">
						{/* Contact Info */}
						<div className="space-y-8 animate-slide-up">
							<div>
								<h2 className="text-3xl font-bold text-white mb-6">Let's Connect</h2>
								<p className="text-gray-400 text-lg leading-relaxed mb-8">
									I'm always open to discussing new projects, creative ideas, or opportunities
									to be part of your vision. Feel free to reach out through any of the channels below.
								</p>
							</div>

							{/* Contact Cards */}
							<div className="space-y-4">
								{contactInfo.map((info, index) => (
									<a
										key={index}
										href={info.link}
										className={`group block bg-gray-800 rounded-xl p-6 transform transition-all duration-500 hover:scale-105 hover:-translate-y-1 animate-float`}
										style={{ animationDelay: `${index * 0.1}s` }}
									>
										<div className="flex items-center gap-4">
											<div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${info.color} flex items-center justify-center text-white text-xl transform group-hover:rotate-12 transition-transform duration-300`}>
												{info.icon}
											</div>
											<div>
												<h3 className="text-gray-400 text-sm mb-1">{info.title}</h3>
												<p className="text-white font-semibold">{info.value}</p>
											</div>
										</div>
									</a>
								))}
							</div>

							{/* Social Links */}
							<div>
								<h3 className="text-xl font-bold text-white mb-4">Follow Me</h3>
								<div className="flex gap-4">
									{socialLinks.map((social, index) => (
										<a
											key={index}
											href={social.link}
											target="_blank"
											rel="noopener noreferrer"
											className={`w-12 h-12 rounded-lg bg-gradient-to-br ${social.color} flex items-center justify-center text-white text-xl transform transition-all duration-300 hover:scale-110 hover:rotate-12 animate-pulse`}
											style={{ animationDelay: `${index * 0.1}s` }}
										>
											{social.icon}
										</a>
									))}
								</div>
							</div>
						</div>

						{/* Contact Form */}
						<div className="animate-slide-up-delay">
							<div className="bg-gray-800 rounded-2xl p-8">
								<h2 className="text-3xl font-bold text-white mb-6">Send a Message</h2>
								<form onSubmit={handleSubmit} className="space-y-6">
									<div>
										<label htmlFor="name" className="block text-gray-300 mb-2">
											Your Name
										</label>
										<input
											type="text"
											id="name"
											name="name"
											value={formData.name}
											onChange={handleChange}
											required
											className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-300"
											placeholder="John Doe"
										/>
									</div>

									<div>
										<label htmlFor="email" className="block text-gray-300 mb-2">
											Your Email
										</label>
										<input
											type="email"
											id="email"
											name="email"
											value={formData.email}
											onChange={handleChange}
											required
											className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-300"
											placeholder="john@example.com"
										/>
									</div>

									<div>
										<label htmlFor="subject" className="block text-gray-300 mb-2">
											Subject
										</label>
										<input
											type="text"
											id="subject"
											name="subject"
											value={formData.subject}
											onChange={handleChange}
											required
											className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-300"
											placeholder="Project Inquiry"
										/>
									</div>

									<div>
										<label htmlFor="message" className="block text-gray-300 mb-2">
											Message
										</label>
										<textarea
											id="message"
											name="message"
											value={formData.message}
											onChange={handleChange}
											required
											rows="6"
											className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-300 resize-none"
											placeholder="Tell me about your project..."
										></textarea>
									</div>

									<button
										type="submit"
										disabled={isSubmitting}
										className="w-full px-6 py-4 bg-gradient-to-r from-pink-600 to-red-600 text-white rounded-lg font-semibold transform transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
									>
										{isSubmitting ? (
											<>Sending...</>
										) : (
											<>
												<FaPaperPlane /> Send Message
											</>
										)}
									</button>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Contact;
