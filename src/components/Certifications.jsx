import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Award, ExternalLink, Calendar, Shield, X } from 'lucide-react';
import { certificationsData } from '../data/certifications';

function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const containerRef = useRef(null);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -50]);

  // Cursor spotlight effect
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  return (
    <section id="certifications" className="py-16 md:py-32 relative overflow-visible min-h-screen">
      {/* Background effects - desktop only */}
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

      <div 
        className="container mx-auto px-4 md:px-6 relative z-10"
        ref={containerRef}
        onMouseMove={handleMouseMove}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#CE4DDB] to-[#A59ADB] bg-clip-text text-transparent"
          >
            Certifications
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Professional certifications and credentials showcasing my expertise and continuous learning journey
          </motion.p>
        </motion.div>

        {/* Cursor Spotlight Effect */}
        <motion.div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background: `radial-gradient(600px circle at ${springX}px ${springY}px, rgba(206, 77, 219, 0.15), transparent 40%)`,
          }}
        />

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {certificationsData.map((cert, index) => (
            <CertificationCard
              key={cert.id}
              cert={cert}
              index={index}
              onClick={() => setSelectedCert(cert)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedCert && (
        <CertificationModal
          cert={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  );
}

function CertificationCard({ cert, index, onClick }) {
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
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -10;
    const rotateYValue = ((x - centerX) / centerX) * 10;
    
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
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
      className="glass p-6 rounded-2xl cursor-pointer group relative overflow-hidden"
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
        {cert.badge}
      </div>

      {/* Icon */}
      <div className="w-16 h-16 bg-gradient-to-br from-[#CE4DDB] to-[#A59ADB] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <Award className="w-8 h-8 text-white" />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#CE4DDB] transition-colors">
        {cert.name}
      </h3>
      <p className="text-gray-400 text-sm mb-4">{cert.issuer}</p>

      {/* Meta Info */}
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          <span>{new Date(cert.issueDate).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-1">
          <Shield className="w-3 h-3" />
          <span>{cert.credentialId}</span>
        </div>
      </div>

      {/* Hover Indicator */}
      <motion.div
        className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ x: -10 }}
        animate={{ x: isHovered ? 0 : -10 }}
      >
        <ExternalLink className="w-5 h-5 text-[#CE4DDB]" />
      </motion.div>
    </motion.div>
  );
}

function CertificationModal({ cert, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="glass rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 bg-[#CE4DDB]/20 hover:bg-[#CE4DDB]/40 rounded-full flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5 text-[#CE4DDB]" />
        </button>

        {/* Header */}
        <div className="flex items-start gap-6 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-[#CE4DDB] to-[#A59ADB] rounded-xl flex items-center justify-center flex-shrink-0">
            <Award className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">{cert.name}</h2>
            <p className="text-[#CE4DDB] text-lg">{cert.issuer}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-[#CE4DDB]/20 text-[#CE4DDB] px-3 py-1 rounded-full text-sm">
                {cert.badge}
              </span>
            </div>
          </div>
        </div>

        {/* Certificate Preview */}
        <div className="bg-black/30 rounded-xl p-6 mb-6">
          <div className="aspect-video bg-gradient-to-br from-[#1A1A1A] to-[#2E2D2D] rounded-lg flex items-center justify-center overflow-hidden">
            {cert.fileType === 'pdf' ? (
              <iframe
                src={cert.image}
                className="w-full h-full"
                title={cert.name}
              />
            ) : (
              <img
                src={cert.image}
                alt={cert.name}
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.querySelector('.fallback').style.display = 'flex';
                }}
              />
            )}
            <div className="fallback w-full h-full flex items-center justify-center" style={{display: 'none'}}>
              <div className="text-center">
                <Award className="w-16 h-16 text-[#CE4DDB] mx-auto mb-4" />
                <p className="text-gray-400">Certificate Preview</p>
                <p className="text-sm text-gray-500 mt-2">{cert.image}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-black/20 rounded-lg p-4">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
              <Shield className="w-4 h-4" />
              <span>Credential ID</span>
            </div>
            <p className="text-white font-semibold">{cert.credentialId}</p>
          </div>
          <div className="bg-black/20 rounded-lg p-4">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
              <Calendar className="w-4 h-4" />
              <span>Issue Date</span>
            </div>
            <p className="text-white font-semibold">
              {new Date(cert.issueDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>

        {/* Verify Button */}
        <a
          href={cert.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#CE4DDB] to-[#A59ADB] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          <ExternalLink className="w-5 h-5" />
          Verify Credential
        </a>
      </motion.div>
    </motion.div>
  );
}

export default Certifications;
