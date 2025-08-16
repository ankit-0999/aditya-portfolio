import { Github, ExternalLink } from "lucide-react";
import Elern from "@/assets/projects/prd1.png";
import pms from "@/assets/projects/pms.png";
import airbnb from "@/assets/projects/airbnb.png";
import foodDeliveryImage from "@/assets/projects/foodDeliveryImage.png";
import getMeAChaiImage from "@/assets/projects/fund.png";
import snakeAIImage from "@/assets/projects/snake.png";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTheme } from "@/provider/page";

const MacOsButtons = () => (
  <div className="flex gap-2 mb-4">
    <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors shadow-md" />
    <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors shadow-md" />
    <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors shadow-md" />
  </div>
);

const ProjectShowcase = () => {
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";

  const projects = [
    {
      title: "Online E-commerce Website",
      description:
        "A complete e-commerce platform built with React.js and related packages during my MERN stack internship. Includes authentication, product listing, cart, and checkout features.",
      tags: ["React.js", "MongoDB", "Node.js", "Express.js", "JWT Auth"],
      links: { github: "#", demo: "#" },
      image: Elern,
      featured: true,
    },
    {
      title: "Expense Tracker",
      description:
        "A MERN stack-based expense tracking application allowing users to manage daily expenses, categorize them, and visualize spending patterns.",
      tags: ["React.js", "Node.js", "MongoDB", "Express.js", "Chart.js"],
      links: { github: "#", demo: "#" },
      image: pms,
      featured: true,
    },
    {
      title: "Weather Forecast App",
      description:
        "A MERN stack application that fetches real-time weather data using a public API, allowing users to search and view weather conditions by city.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "OpenWeather API"],
      links: { github: "#", demo: "#" },
      image: airbnb,
      featured: true,
    },
    {
      title: "Anime Descriptive App",
      description:
        "A React.js project that provides detailed anime information fetched from a public API. Includes search, filtering, and responsive design.",
      tags: ["React.js", "REST API", "TailwindCSS"],
      links: { github: "#", demo: "#" },
      image: foodDeliveryImage,
      featured: false,
    },
    {
      title: "Netflix Clone",
      description:
        "A front-end Netflix UI clone created using HTML5 and CSS3, showcasing responsive design and media layouts.",
      tags: ["HTML5", "CSS3", "Responsive Design"],
      links: { github: "#", demo: "#" },
      image: getMeAChaiImage,
      featured: false,
    },
    {
      title: "Scientific Calculator",
      description:
        "A Java Swing-based calculator developed during my internship at Techzex Pvt Ltd. Includes advanced mathematical operations with a user-friendly GUI.",
      tags: ["Java", "Swing"],
      links: { github: "#", demo: "#" },
      image: snakeAIImage,
      featured: false,
    },
  ];

  return (
    <div
      className={`pt-40 min-h-screen p-8 ${
        isDarkMode
          ? "bg-gradient-to-b from-[#020617] via-[#0a0f1f] to-[#000D1A]/90 text-slate-100"
          : "bg-gradient-to-b from-[#f0f4f8] via-[#e2e8f0] to-[#cbd5e1] text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {projects.map((project, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center group rounded-lg p-[2px] bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-500 bg-[length:400%_400%] animate-gradient-xy hover:bg-[length:100%_100%] transition-all duration-700 shadow-lg"
          >
            {/* Image Section */}
            <div className="md:w-1/2 overflow-hidden rounded-lg">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Text Section */}
            <Card
              className={`md:w-1/2 rounded-lg overflow-hidden shadow-md transition-transform duration-500 group-hover:scale-105 group-hover:shadow-2xl p-6 ${
                isDarkMode
                  ? "bg-gradient-to-br from-slate-800 to-gray-900"
                  : "bg-gradient-to-br from-white to-gray-100"
              }`}
            >
              <MacOsButtons />

              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-emerald-400 text-sm font-mono mb-2 tracking-wide uppercase">
                      Featured Project
                    </div>
                    <CardTitle
                      className={`text-3xl font-bold ${
                        isDarkMode ? "text-slate-100" : "text-gray-900"
                      }`}
                    >
                      {project.title}
                    </CardTitle>
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.links.github}
                      className="text-slate-400 hover:text-emerald-400 transition-all duration-300 transform hover:scale-125"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={22} />
                    </a>
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        className="text-slate-400 hover:text-emerald-400 transition-all duration-300 transform hover:scale-125"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={22} />
                      </a>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="mt-4">
                <p
                  className={`mb-6 text-lg leading-relaxed ${
                    isDarkMode ? "text-slate-300" : "text-gray-700"
                  }`}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-sm font-medium rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 text-gray-900 shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectShowcase;
