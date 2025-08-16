import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/provider/page";
import { Marquee } from "@/components/magicui/marquee";
import {
  Code2,
  Paintbrush,
  Database,
  Layout,
  Cpu,
  GitBranch,
  Server,
  FileCode,
  Figma,
  Github,
} from "lucide-react";
import { SiPycharm } from "react-icons/si";
import { SiMongodb } from "react-icons/si";
import { BsFileEarmarkCode } from "react-icons/bs";
import { TbBrandVscode } from "react-icons/tb";

interface Skill {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategory {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  color: string;
  skills: Skill[];
}

interface SkillCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  skills: Skill[];
  color: string;
  isDark: boolean;
}

const SkillCard = ({
  icon: Icon,
  title,
  skills,
  color,
  isDark,
}: SkillCardProps) => (
  <Card
    className={`group relative overflow-hidden ${
      isDark ? "bg-gray-900/80 border-gray-700" : "bg-white/90 border-gray-200"
    } hover:scale-[1.02] transition-all duration-300 hover:shadow-xl ${
      isDark ? "hover:shadow-blue-500/20" : "hover:shadow-blue-500/10"
    }`}
  >
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(100,100,255,0.1)] to-transparent group-hover:via-[rgba(100,100,255,0.2)] animate-shimmer"></div>
    <CardContent className="p-6 relative z-10">
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`p-3 rounded-xl ${
            isDark ? "bg-gray-800/50" : "bg-gray-100"
          } ${color} group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-8 h-8" />
        </div>
        <h3
          className={`text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${
            isDark ? "from-white to-gray-400" : "from-gray-900 to-gray-600"
          }`}
        >
          {title}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge
            key={index}
            variant="outline"
            className={`group/badge relative ${
              isDark
                ? "bg-gray-800/50 hover:bg-gray-700/80 text-gray-100 border-gray-600"
                : "bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-300"
            } flex items-center gap-2 py-2 px-3 transition-all duration-300 hover:scale-105 hover:shadow-lg ${
              isDark ? "hover:shadow-blue-500/20" : "hover:shadow-blue-500/10"
            }`}
          >
            <span className="transform group-hover/badge:scale-110 transition-transform duration-300">
              {skill.icon}
            </span>
            <span className="font-medium">{skill.name}</span>
          </Badge>
        ))}
      </div>
    </CardContent>
  </Card>
);

const SkillsSection = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const skillCategories: SkillCategory[] = [
    {
      icon: Code2,
      title: "Programming Languages",
      color: "text-blue-400",
      skills: [
        { name: "C", icon: <BsFileEarmarkCode className="w-4 h-4 text-blue-500" /> },
        { name: "Java", icon: <FileCode className="w-4 h-4 text-orange-500" /> },
        { name: "Python", icon: <FileCode className="w-4 h-4 text-yellow-500" /> },
      ],
    },
    {
      icon: Layout,
      title: "Frontend Development",
      color: "text-green-400",
      skills: [
        { name: "HTML5", icon: <BsFileEarmarkCode className="w-4 h-4 text-[#E34F26]" /> },
        { name: "CSS3", icon: <BsFileEarmarkCode className="w-4 h-4 text-[#1572B6]" /> },
        { name: "JavaScript", icon: <FileCode className="w-4 h-4 text-yellow-400" /> },
        { name: "React.js", icon: <FileCode className="w-4 h-4 text-[#61DAFB]" /> },
      ],
    },
    {
      icon: Database,
      title: "Backend Development",
      color: "text-purple-400",
      skills: [
        { name: "Node.js", icon: <Server className="w-4 h-4 text-[#339933]" /> },
        { name: "Express.js", icon: <Server className="w-4 h-4 text-gray-400" /> },
        { name: "MongoDB", icon: <SiMongodb className="w-4 h-4 text-[#47A248]" /> },
      ],
    },
    {
      icon: Cpu,
      title: "Tools & Others",
      color: "text-orange-400",
      skills: [
        { name: "Git", icon: <GitBranch className="w-4 h-4 text-[#F05032]" /> },
        { name: "GitHub", icon: <Github className="w-4 h-4 text-black" /> },
        { name: "Figma", icon: <Figma className="w-4 h-4 text-[#F24E1E]" /> },
        { name: "ChatGPT", icon: <Paintbrush className="w-4 h-4 text-green-500" /> },
        { name: "PyCharm", icon: <SiPycharm className="w-4 h-4 text-green-400" /> },
        { name: "VS Code", icon: <TbBrandVscode className="w-4 h-4 text-[#007ACC]" /> },
      ],
    },
  ];

  return (
    <main
      className={`lg:pt-0 flex flex-col items-center justify-center ${
        isDark ? "bg-[#090F1C] text-white" : "bg-gray-50 text-gray-900"
      } min-h-screen`}
    >
      <div className="text-center mb-8">
        <h1
          className={`text-4xl font-bold ${
            isDark ? "text-white" : "text-gray-900"
          } bg-clip-text text-transparent bg-gradient-to-r ${
            isDark
              ? "from-blue-400 via-purple-400 to-pink-400"
              : "from-blue-600 via-purple-600 to-pink-600"
          }`}
        >
          My Tech Stack
        </h1>
      </div>

      <div className="text-center">
        <div
          className={`inline-flex items-center gap-2 px-4 py-1 rounded-full ${
            isDark ? "bg-white/5" : "bg-black/5"
          } backdrop-blur-sm border ${
            isDark ? "border-white/10" : "border-black/10"
          }`}
        >
          <span
            className={`text-sm font-medium tracking-wider uppercase ${
              isDark ? "text-blue-300" : "text-blue-600"
            }`}
          >
            Technologies I work with
          </span>
          <span
            className={`inline-block w-1.5 h-1.5 rounded-full ${
              isDark ? "bg-blue-400" : "bg-blue-500"
            } animate-pulse`}
          ></span>
        </div>
      </div>

      <section className="container mx-auto px-4 py-11">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              icon={category.icon}
              title={category.title}
              skills={category.skills}
              color={category.color}
              isDark={isDark}
            />
          ))}
        </div>
      </section>
    </main>
  );
};

export default SkillsSection;
