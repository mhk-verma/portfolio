import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Github, ExternalLink, ArrowRight, Code2, Star, Zap } from 'lucide-react';
import { projectsData } from '../data/projects';
import { useState, useEffect, useRef } from 'react';

// Magnetic button component
function MagneticButton({ href, icon: Icon, children }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    x.set(mouseX * 0.3);
    y.set(mouseY * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#CE4DDB] to-[#A59ADB] text-white font-medium"
    >
      <Icon size={18} />
      {children}
    </motion.a>
  );
}

// 3D Card with tilt effect - disabled on mobile for performance
function ProjectCard3D({ project, index, isFeatured = false }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMouseMove = (e) => {
    if (isMobile) return; // Disable 3D effects on mobile
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -8;
    const rotateYValue = ((x - centerX) / centerX) * 8;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  if (isFeatured) {
    const isEven = index % 2 === 0;
    return (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2 }}
        className="group mb-12"
      >
        <div className={`grid lg:grid-cols-2 gap-6 md:gap-8 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
          {/* Browser frame with image */}
          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseEnter}
            style={{
              transformStyle: 'preserve-3d',
              perspective: 1000
            }}
            animate={{
              rotateX: !isMobile ? rotateX : 0,
              rotateY: !isMobile ? rotateY : 0
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="relative rounded-2xl overflow-hidden aspect-video glass cursor-pointer"
          >
            {/* Browser frame */}
            <div className="absolute top-0 left-0 right-0 h-8 bg-black/50 flex items-center gap-2 px-4 z-10">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>

            <motion.div
              animate={{
                scale: isHovered ? 1.1 : 1
              }}
              transition={{ duration: 0.5 }}
              className="relative h-full pt-8"
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error('Image failed to load:', project.image);
                  e.target.style.display = 'none';
                  e.target.parentElement.querySelector('.fallback-text').style.display = 'flex';
                }}
              />
              <div className="fallback-text absolute inset-0 bg-gradient-to-br from-[#CE4DDB]/20 to-black flex items-center justify-center" style={{display: 'none'}}>
                <div className="text-center p-8">
                  <div className="text-4xl font-bold text-gradient mb-2">{project.name}</div>
                  <p className="text-gray-400">Image loading failed</p>
                </div>
              </div>
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                initial={{ opacity: 0.6 }}
                animate={{ opacity: isHovered ? 0.8 : 0.6 }}
              />
            </motion.div>
          </motion.div>

          {/* Project info */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 + 0.1 }}
            className="space-y-4"
          >
            <motion.div
              className="flex items-center gap-2 mb-2"
              whileHover={{ x: 5 }}
            >
              <Star className="text-[#CE4DDB] w-5 h-5" />
              <span className="text-[#CE4DDB] text-sm font-semibold">Featured Project</span>
            </motion.div>

            <h3 className="text-3xl font-bold text-gradient">{project.name}</h3>

            <p className="text-gray-400 leading-relaxed">{project.description}</p>

            {/* Tech stack pills */}
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-3 py-1 rounded-full bg-[#CE4DDB]/20 text-[#CE4DDB] text-sm border border-[#CE4DDB]/30"
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            {/* Magnetic buttons */}
            <div className="flex gap-4 pt-4">
              <MagneticButton href={project.github} icon={Github}>
                Code
              </MagneticButton>
              {project.live && (
                <MagneticButton href={project.live} icon={ExternalLink}>
                  Live Demo
                </MagneticButton>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5, type: 'spring', stiffness: 300, damping: 20 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000
      }}
      animate={{
        rotateX: !isMobile ? rotateX : 0,
        rotateY: !isMobile ? rotateY : 0,
        scale: isHovered ? 1.02 : 1
      }}
      className="glass p-4 md:p-6 rounded-2xl cursor-pointer group relative overflow-hidden"
    >
      {/* Glare Effect */}
      {isHovered && !isMobile && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            background: `linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%)`
          }}
        />
      )}

      {/* Badge */}
      <div className="absolute top-4 right-4 bg-[#CE4DDB]/20 text-[#CE4DDB] px-3 py-1 rounded-full text-xs font-semibold">
        Featured
      </div>

      {/* Icon */}
      <div className="w-16 h-16 bg-gradient-to-br from-[#CE4DDB] to-[#A59ADB] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <Code2 className="w-8 h-8 text-white" />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#CE4DDB] transition-colors">
        {project.name}
      </h3>
      <p className="text-gray-400 text-sm mb-4">{project.description}</p>

      {/* Meta Info */}
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <Github className="w-3 h-3" />
          <span>Code</span>
        </div>
        <div className="flex items-center gap-1">
          <ExternalLink className="w-3 h-3" />
          <span>Live</span>
        </div>
      </div>

      {/* Hover Indicator */}
      <motion.div
        className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ x: -10 }}
        animate={{ x: isHovered ? 0 : -10 }}
      >
        <ArrowRight className="w-5 h-5 text-[#CE4DDB]" />
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -50]);

  const featuredProjects = projectsData.filter(p => p.featured);
  const otherProjects = projectsData.filter(p => !p.featured);

  return (
    <section id="projects" className="py-16 md:py-32 relative overflow-visible min-h-screen">
      {/* Background effects - desktop only for performance */}
      <div className="hidden md:block">
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-0 right-0 w-96 h-96 bg-[#CE4DDB]/10 rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-0 left-0 w-80 h-80 bg-[#A59ADB]/10 rounded-full blur-3xl"
        />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center mb-16"
          >
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <Code2 size={40} className="text-[#A59ADB]" />
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold text-gradient mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A showcase of my best work, featuring modern technologies and innovative solutions
            </p>
          </motion.div>

          {/* Featured Projects */}
          <div className="space-y-24 mb-20">
            {featuredProjects.map((project, index) => (
              <ProjectCard3D 
                key={project.id} 
                project={project} 
                index={index} 
                isFeatured={true}
              />
            ))}
          </div>

          {/* Other Projects */}
          {otherProjects.length > 0 && (
            <>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-2xl md:text-3xl font-bold mb-8 text-gradient flex items-center gap-3"
              >
                <Zap size={28} className="text-[#A59ADB]" />
                Other Projects
              </motion.h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherProjects.map((project, index) => (
                  <ProjectCard3D 
                    key={project.id} 
                    project={project} 
                    index={index} 
                    isFeatured={false}
                  />
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
