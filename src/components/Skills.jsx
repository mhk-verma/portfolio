import { motion, useScroll, useTransform } from 'framer-motion';
import { skillsData } from '../data/skills';
import { Cpu, Code2, Layers, Terminal, Sparkles } from 'lucide-react';
import { useState } from 'react';

// Skill badge component
function SkillBadge({ skill, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ scale: 1.1, y: -2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/30 border border-purple-500/20 hover:border-purple-500/50 transition-all cursor-default"
    >
      <span className="text-gray-300 text-sm">{skill.name}</span>
    </motion.div>
  );
}

// Skill category card component
function SkillCategoryCard({ category, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = category.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02, y: -5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="glass p-6 rounded-2xl relative overflow-hidden"
      style={{
        borderColor: isHovered ? 'rgba(206, 77, 219, 0.5)' : 'rgba(206, 77, 219, 0.1)',
        borderWidth: '1px',
        borderStyle: 'solid'
      }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent"
        animate={{ opacity: isHovered ? 1 : 0 }}
      />
      <div className="relative z-10">
        <motion.div
          className="flex items-center gap-3 mb-4"
          animate={{ x: isHovered ? 5 : 0 }}
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#CE4DDB] to-[#A59ADB] flex items-center justify-center">
            <Icon size={24} className="text-white" />
          </div>
          <h3 className="text-xl font-bold text-gradient">{category.name}</h3>
        </motion.div>
        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill, skillIndex) => (
            <SkillBadge key={skill.name} skill={skill} index={skillIndex} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 80]);
  const y2 = useTransform(scrollY, [0, 500], [0, -40]);

  const categories = [
    { name: 'Frontend', skills: skillsData.frontend, icon: Code2, color: '#A59ADB' },
    { name: 'Backend', skills: skillsData.backend, icon: Terminal, color: '#CE4DDB' },
    { name: 'Tools & DevOps', skills: skillsData.tools, icon: Sparkles, color: '#A59ADB' },
    { name: 'Core Concepts', skills: skillsData.other, icon: Layers, color: '#CE4DDB' }
  ];

  return (
    <section id="skills" className="py-16 md:py-32 relative overflow-visible min-h-screen">
      {/* Background effects */}
      <div className="hidden md:block">
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-0 left-0 w-96 h-96 bg-[#CE4DDB]/10 rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-0 right-0 w-80 h-80 bg-[#A59ADB]/10 rounded-full blur-3xl"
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
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 8, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <Cpu size={40} className="text-[#A59ADB]" />
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold text-gradient mb-4">
              Skills & Technologies
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A comprehensive toolkit built through years of experience and continuous learning
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {categories.map((category, categoryIndex) => (
              <SkillCategoryCard
                key={category.name}
                category={category}
                index={categoryIndex}
              />
            ))}
          </div>

          {/* Stats section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { icon: Code2, label: 'Languages', value: '10+' },
              { icon: Terminal, label: 'Tools', value: '15+' },
              { icon: Layers, label: 'Frameworks', value: '8+' },
              { icon: Sparkles, label: 'Projects', value: '7+' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass p-6 rounded-2xl text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="flex justify-center mb-3"
                >
                  <stat.icon size={32} className="text-[#A59ADB]" />
                </motion.div>
                <div className="text-2xl font-bold text-gradient mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
