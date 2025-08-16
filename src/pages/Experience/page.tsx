import { Card } from "@/components/ui/card";
import { Briefcase, Calendar, Code } from "lucide-react";
import { ReactNode } from "react";
import { useTheme } from "../../provider/page";
import { motion } from "framer-motion";


import ecommerceImage from "../../assets/projects/3.webp";
import javaImage from "../../assets/projects/java-programming-tutorial.jpg";

export default function ProfessionalJourney() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`${isDark ? "bg-gradient-to-b from-[#090F1C] to-[#1A2238]" : "bg-gradient-to-b from-zinc-50 to-white"} py-20 md:py-32 min-h-screen relative overflow-hidden`}
    >
      {/* Grid Background */}
      <div className="absolute inset-0">
        <div
          className={`absolute inset-0 ${isDark
            ? "bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]"
            : "bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)]"
            } bg-[size:3rem_3rem] md:bg-[size:4rem_4rem]`}
        />
        <div
          className={`absolute inset-0 ${isDark
            ? "bg-gradient-to-r from-[#090F1C] via-transparent to-[#090F1C]"
            : "bg-gradient-to-r from-zinc-50 via-transparent to-zinc-50"
            }`}
        />
      </div>

      <div className="@container mx-auto max-w-7xl px-6 md:px-8 lg:px-12 relative">
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`text-balance text-4xl font-extrabold lg:text-5xl tracking-wide ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Professional Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`mt-4 text-lg max-w-2xl mx-auto ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
            A timeline of my achievements, internships, and learning experiences.
          </motion.p>
        </div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2 mx-auto mt-12 gap-5 md:gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >




          {/* MERN-Stack Developer Intern */}
          <ExperienceCard
            title="MERN-Stack Developer Intern"
            company="TechnoBoot Pvt Ltd"
            period="June 2024 - July 2024"
            image={ecommerceImage}
            description="Built an e-commerce application with authentication, product management, and payment processing. Implemented Cloudinary for image uploads, Stripe for secure payments, and RESTful APIs for backend operations."
            icon={<Briefcase />}
          />

          {/* Java Programming Intern */}
          <ExperienceCard
            title="Java Programming Intern"
            company="Central Tool Room & Training Centre (CTTC)"
            period="June 2023 - July 2023"
            image={javaImage}
            description="Gained proficiency in core and advanced Java, covering OOP concepts, multi-threading, exception handling, and file management."
            icon={<Briefcase />}
          />
        </motion.div>
      </div>
    </section>
  );
}

interface ExperienceCardProps {
  title: string;
  company: string;
  period: string;
  description: ReactNode;
  icon: ReactNode;
  image?: string;
}

const ExperienceCard = ({
  title,
  company,
  period,
  description,
  icon,
  image,
}: ExperienceCardProps) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
    >
      <Card
        className={`group h-full ${isDark
          ? "bg-gradient-to-b from-[#1A2238] to-[#2C3E50] border-gray-700 hover:shadow-blue-500/20"
          : "bg-gradient-to-b from-white to-gray-100 border-gray-200 hover:shadow-blue-500/10"
          } rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-2 overflow-hidden`}
      >
        {image && (
          <div className="w-full h-40 overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
            />
          </div>
        )}
        <div className="flex flex-col p-4 gap-2">
          <div className="flex items-center gap-2 mb-1">
            <div
              className={`size-5 ${isDark ? "text-blue-400" : "text-blue-600"}`}
            >
              {icon}
            </div>
            <h3
              className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              {title}
            </h3>
          </div>

          <div>
            <p
              className={`font-medium text-sm ${isDark ? "text-blue-400" : "text-blue-600"}`}
            >
              {company}
            </p>
            <div
              className={`flex items-center gap-1 ${isDark ? "text-gray-400" : "text-gray-500"} mt-1 mb-2`}
            >
              <Calendar className="size-3" />
              <span className="text-xs">{period}</span>
            </div>
            <div className={`${isDark ? "text-gray-300" : "text-gray-600"} text-sm`}>
              {description}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
