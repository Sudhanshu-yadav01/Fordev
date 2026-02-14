import React from "react";
import CardSwap, {Card} from "../components/CardSwap";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A modern e-commerce platform with real-time inventory management, built with React and Node.js.",
    tech: "React, Node.js, MongoDB",
    image: "🛒",
    liveLink: "https://example.com/ecommerce",
    githubLink: "https://github.com/fordev/ecommerce",
  },
  {
    title: "AI Chat Application",
    description:
      "Real-time messaging app with AI-powered suggestions and intelligent conversation analysis.",
    tech: "React, WebSocket, Python",
    image: "💬",
    liveLink: "https://example.com/chat",
    githubLink: "https://github.com/fordev/chat-app",
  },
  {
    title: "Project Management Tool",
    description:
      "Collaborative project management with kanban boards, real-time updates, and team analytics.",
    tech: "Vue.js, Firebase, Tailwind",
    image: "📊",
    liveLink: "https://example.com/pm-tool",
    githubLink: "https://github.com/fordev/pm-tool",
  },
  {
    title: "Music Streaming Service",
    description:
      "High-performance music streaming platform with personalized recommendations and playlists.",
    tech: "React, Express, PostgreSQL",
    image: "🎵",
    liveLink: "https://example.com/music",
    githubLink: "https://github.com/fordev/music-stream",
  },
  {
    title: "Social Media Dashboard",
    description:
      "Unified social media dashboard with analytics, scheduling, and team collaboration features.",
    tech: "Next.js, GraphQL, AWS",
    image: "📱",
    liveLink: "https://example.com/dashboard",
    githubLink: "https://github.com/fordev/social-dashboard",
  },
];

export default function Projects() {
  return (
    <section className="min-h-screen bg-black py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4">
            OUR <span className="text-violet-500">PROJECTS</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Check out some of our latest and greatest projects that showcase our
            expertise in modern web development.
          </p>
        </div>

        {/* CardSwap Component - Centered with more spacing */}
        <div className="flex justify-center items-center mb-32">
          <div
            style={{
              height: "500px",
              width: "100%",
              maxWidth: "650px",
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <CardSwap
              cardDistance={60}
              verticalDistance={70}
              delay={4000}
              pauseOnHover={true}
              width={450}
              height={350}
            >
              {projects.map((project, index) => (
                <Card key={index}>
                  <div className="w-full h-full p-8 bg-gradient-to-br from-violet-900/50 to-black border border-violet-500/30 rounded-xl flex flex-col justify-between cursor-pointer">
                    {/* Project Icon */}
                    <div className="text-5xl mb-4">{project.image}</div>

                    {/* Title */}
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.split(", ").map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-violet-600/30 text-violet-300 text-xs rounded-full border border-violet-500/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Learn More Button */}
                    <button className="mt-4 w-full py-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-lg transition-colors">
                      Learn More
                    </button>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>

        {/* Project Details Grid - All at once */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Project <span className="text-violet-500">Details</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-violet-900/30 to-black border border-violet-500/40 rounded-2xl p-8 hover:border-violet-500/60 transition-all duration-300"
              >
                {/* Icon */}
                <div className="text-4xl mb-4">{project.image}</div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.split(", ").map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-violet-600/40 text-violet-300 text-xs rounded-full border border-violet-500/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-lg transition-colors text-center text-sm"
                  >
                    Live →
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 border border-violet-600 text-violet-400 hover:bg-violet-600/10 font-semibold rounded-lg transition-colors text-center text-sm"
                  >
                    GitHub →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-24">
          <p className="text-gray-400 mb-6">
            Ready to start your next project?
          </p>
          <button className="px-8 py-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-full transition-colors">
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
}
