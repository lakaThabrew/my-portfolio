import React, { useState, useEffect } from "react";
import { Globe, Github, ExternalLink, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ProjectPage = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  const hasValidUrl = (url) => Boolean(url && url !== "#");

  return (
    <div className="pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20 min-h-screen bg-transparent transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
              Projects
            </span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A selection of projects that showcase my passion for building
            digital experiences.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group flex flex-col h-full bg-white dark:bg-gray-800/80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-brand-primary/15 border border-gray-100 dark:border-white/5 hover:border-brand-primary/30 transition-all duration-300"
            >
              {/* Project Thumbnail */}
              <div
                className="relative aspect-[16/10] bg-gray-100 dark:bg-gray-900 overflow-hidden cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="absolute inset-0 bg-brand-dark/15 group-hover:bg-black/30 transition-colors duration-300 z-10 flex items-center justify-center">
                  <span className="px-4 py-2 rounded-full bg-white/90 text-gray-900 text-xs font-semibold flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-300 shadow-lg">
                    View Details <ArrowUpRight size={14} />
                  </span>
                </div>
                <img
                  loading="lazy"
                  decoding="async"
                  src={process.env.PUBLIC_URL + project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                {project.year && (
                  <span className="absolute top-3 right-3 z-20 px-2.5 py-1 bg-black/60 backdrop-blur-sm text-white text-xs font-mono rounded-md">
                    {project.year}
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <div className="mb-3">
                  <span className="inline-block px-2.5 py-1 bg-brand-primary/10 dark:bg-brand-primary/20 text-brand-primary dark:text-brand-accent rounded-full text-xs font-semibold line-clamp-1">
                    {project.category}
                  </span>
                </div>

                <h2
                  onClick={() => setSelectedProject(project)}
                  className="text-xl font-bold text-gray-900 dark:text-white mb-2.5 line-clamp-2 group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors cursor-pointer"
                >
                  {project.title}
                </h2>

                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-3 mb-4">
                  {project.description || project.longDescription}
                </p>

                {/* Tech Stack Preview */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-gray-100 dark:bg-gray-900/70 text-gray-700 dark:text-brand-accent text-xs font-medium rounded-md border border-gray-200 dark:border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-900/70 text-gray-500 dark:text-gray-400 text-xs font-medium rounded-md border border-gray-200 dark:border-gray-700">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Card Actions */}
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/5 flex flex-wrap items-center gap-2">
                  {hasValidUrl(project.liveUrl) && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 bg-brand-dark dark:bg-white text-white dark:text-brand-dark rounded-lg text-xs font-semibold hover:bg-brand-primary dark:hover:bg-brand-accent transition-colors flex items-center gap-1.5"
                    >
                      <Globe size={14} />
                      Live Demo
                    </a>
                  )}
                  {hasValidUrl(project.githubUrl) && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white rounded-lg text-xs font-semibold hover:bg-brand-primary/5 dark:hover:bg-brand-secondary/10 transition-colors flex items-center gap-1.5"
                    >
                      <Github size={14} />
                      Code
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="ml-auto px-3.5 py-2 bg-brand-primary/10 hover:bg-brand-primary text-brand-primary hover:text-white dark:bg-brand-accent/10 dark:hover:bg-brand-accent dark:text-brand-accent dark:hover:text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <ExternalLink size={14} />
                    Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-white/10"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="sticky top-4 float-right mr-4 mt-4 z-30 p-2 rounded-full bg-black/60 hover:bg-brand-primary text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="aspect-[16/9] w-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <img
                  src={process.env.PUBLIC_URL + selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 bg-brand-primary/10 dark:bg-brand-primary/20 text-brand-primary dark:text-brand-accent rounded-full text-xs font-semibold">
                    {selectedProject.category}
                  </span>
                  {selectedProject.year && (
                    <span className="text-gray-500 dark:text-gray-400 text-xs font-mono">
                      {selectedProject.year}
                    </span>
                  )}
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  {selectedProject.title}
                </h2>

                <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                  {selectedProject.longDescription ||
                    selectedProject.description}
                </p>

                {selectedProject.features?.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2 text-sm uppercase tracking-wider">
                      <ExternalLink
                        size={16}
                        className="text-brand-secondary"
                      />
                      Key Features
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedProject.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start text-gray-600 dark:text-gray-400 text-sm"
                        >
                          <span className="w-1.5 h-1.5 bg-brand-secondary rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-brand-accent text-xs font-medium rounded-lg border border-gray-200 dark:border-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-2 border-t border-gray-100 dark:border-white/10">
                  {hasValidUrl(selectedProject.liveUrl) && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-brand-dark dark:bg-white text-white dark:text-brand-dark rounded-lg text-sm font-semibold hover:bg-brand-primary dark:hover:bg-brand-accent transition-colors flex items-center gap-2"
                    >
                      <Globe size={16} />
                      Live Demo
                    </a>
                  )}
                  {hasValidUrl(selectedProject.githubUrl) && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white rounded-lg text-sm font-semibold hover:bg-brand-primary/5 dark:hover:bg-brand-secondary/10 transition-colors flex items-center gap-2"
                    >
                      <Github size={16} />
                      Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectPage;
