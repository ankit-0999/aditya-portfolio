import HeroImg from "../../assets/hero.jpg";
import { useTheme } from "../../provider/page";
import OlovaLogo from "../../assets/olova.png";

export default function About() {
  const { theme } = useTheme();

  return (
    <section
      id="about"
      className={`py-16 md:py-32 ${
        theme === "dark"
          ? "bg-[#090f1c] text-white"
          : "bg-white text-gray-900"
      }`}
    >
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <h2
          className={`relative z-10 max-w-xl text-4xl font-medium lg:text-5xl ${
            theme === "dark" ? "text-white" : "text-gray-900"
          }`}
        >
          Full-Stack Developer | AI & Cloud Enthusiast
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
          
          {/* Image Section */}
          <div className="relative mb-6 sm:mb-0">
            <div
              className={`bg-linear-to-b aspect-76/59 relative rounded-2xl p-px ${
                theme === "dark" ? "from-zinc-700" : "from-zinc-300"
              } to-transparent`}
            >
              <img
                src={HeroImg}
                className={`rounded-[15px] ${
                  theme === "dark" ? "block" : "hidden"
                }`}
                alt="Portfolio theme dark"
                width={1207}
                height={929}
              />
              <img
                src={HeroImg}
                className={`rounded-[15px] shadow ${
                  theme === "dark" ? "hidden" : "block"
                }`}
                alt="Portfolio theme light"
                width={1207}
                height={929}
              />
            </div>
          </div>

          {/* Text Section */}
          <div className="relative space-y-4">
            <p
              className={`${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
              }`}
            >
              I’m <span className="font-bold">Aditya Sandil</span>, a passionate Full-Stack Developer with strong
              problem-solving skills and a focus on delivering scalable, efficient solutions.
              Proficient in both frontend and backend technologies, I specialize in the MERN
              stack and have experience with cloud platforms, AI/ML concepts, and database management.
            </p>
            <p
              className={`${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
              }`}
            >
              My career objective is to leverage my technical expertise and creativity to build
              impactful digital products, while continuously enhancing my knowledge in emerging
              technologies such as Artificial Intelligence and Cloud Computing.
              I aim to contribute to innovative projects that create real-world value.
            </p>

            <div className="pt-6">
              <blockquote
                className={`border-l-4 ${
                  theme === "dark" ? "border-gray-700" : "border-gray-300"
                } pl-4`}
              >
                <p
                  className={
                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                  }
                >
                  I believe in continuous learning, teamwork, and time management as key
                  drivers of professional growth. My portfolio reflects a blend of technical
                  skills, dedication, and the ability to adapt quickly to new challenges.
                </p>

                <div className="mt-6 space-y-3">
                  <cite
                    className={`block font-medium ${
                      theme === "dark" ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Aditya Sandil
                  </cite>
                  <div className="flex items-center gap-2">
                    <img
                      className="h-5 w-auto"
                      src={OlovaLogo}
                      alt="Portfolio Logo"
                    />
                    <span>Portfolio Projects</span>
                  </div>
                </div>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
