import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { certificatesData, appreciationCertificates, aiProCertificate } from '../data/certificates';
import { Award, ExternalLink, ZoomIn, X, ChevronLeft, ChevronRight, Trophy, Star, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { pdfjs } from 'react-pdf';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

// AI Pro Dedicated Box Component
function AIProDedicatedBox({ certificate, onView }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      whileHover={{ y: -10, scale: 1.02 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative cursor-pointer mb-12"
      onClick={() => onView(certificate)}
    >
      {/* Animated border glow */}
      <motion.div
        className="absolute inset-0 rounded-3xl"
        style={{
          background: `linear-gradient(135deg, ${certificate.color}, #CE4DDB, #A59ADB)`,
          filter: 'blur(20px)',
          opacity: isHovered ? 0.6 : 0.3
        }}
        animate={{
          opacity: isHovered ? [0.6, 0.8, 0.6] : 0.3
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Main content box */}
      <div className="relative glass p-8 md:p-12 rounded-3xl border-2 border-[#8B0000]/30 overflow-hidden">
        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#8B0000]/30 rounded-full"
              animate={{
                y: [0, -100],
                x: [0, (i % 2 === 0 ? 50 : -50)],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 3 + i * 0.2,
                repeat: Infinity,
                delay: i * 0.1
              }}
              style={{
                left: `${10 + i * 5}%`,
                top: `${50 + (i % 3) * 20}%`
              }}
            />
          ))}
        </div>

        {/* Sparkle icons */}
        <motion.div
          className="absolute top-4 right-4"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity }}
        >
          <Sparkles size={24} className="text-[#8B0000]" />
        </motion.div>

        <motion.div
          className="absolute bottom-4 left-4"
          animate={{ rotate: -360 }}
          transition={{ duration: 8, repeat: Infinity }}
        >
          <Sparkles size={20} className="text-[#CE4DDB]" />
        </motion.div>

        {/* Content */}
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          {/* Icon */}
          <motion.div
            animate={{
              rotate: isHovered ? [0, -15, 15, -15, 0] : 0,
              scale: isHovered ? 1.2 : 1
            }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0"
          >
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center bg-gradient-to-br from-[#8B0000]/30 to-[#CE4DDB]/30 border-2 border-[#8B0000]/50">
              <Award size={48} className="text-[#8B0000]" />
            </div>
          </motion.div>

          {/* Text content */}
          <div className="flex-1 text-center md:text-left">
            <motion.div
              className="inline-block px-4 py-1 bg-[#8B0000]/20 rounded-full text-[#8B0000] text-sm font-bold mb-3"
              animate={{ scale: isHovered ? 1.05 : 1 }}
            >
              ⭐ SPECIAL CERTIFICATION ⭐
            </motion.div>
            <h3 className="text-2xl md:text-3xl font-bold text-gradient mb-2">
              {certificate.title}
            </h3>
            <p className="text-[#A59ADB] font-semibold text-lg mb-2">{certificate.issuer}</p>
            <p className="text-gray-400 mb-4">{certificate.description}</p>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <span className="text-sm text-gray-500 bg-gray-800/50 px-4 py-2 rounded-full">
                {certificate.date}
              </span>
              <motion.div
                animate={{ x: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
                className="flex items-center gap-2 text-[#8B0000] font-semibold"
              >
                <ZoomIn size={18} />
                <span>View Certificate</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Certificate card component
function CertificateCard({ certificate, index, onView, isFeatured = false }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      whileHover={{ y: -10, scale: isFeatured ? 1.03 : 1.02 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`glass p-6 rounded-2xl relative overflow-hidden group cursor-pointer ${
        isFeatured ? 'border-2 border-[#CE4DDB]/50' : ''
      }`}
      onClick={() => onView(certificate)}
    >
      {/* Featured badge */}
      {isFeatured && (
        <motion.div
          className="absolute top-2 right-2 px-3 py-1 bg-[#CE4DDB]/20 rounded-full text-[#CE4DDB] text-xs font-bold"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ⭐ Featured
        </motion.div>
      )}

      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${certificate.color}20 0%, transparent 70%)`
        }}
        animate={{
          background: [
            `radial-gradient(circle at 50% 50%, ${certificate.color}10 0%, transparent 70%)`,
            `radial-gradient(circle at 50% 50%, ${certificate.color}25 0%, transparent 70%)`,
            `radial-gradient(circle at 50% 50%, ${certificate.color}10 0%, transparent 70%)`
          ]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Certificate icon with animation */}
      <motion.div
        className="relative z-10 mb-4"
        animate={{
          rotate: isHovered ? [0, -10, 10, -10, 0] : 0,
          scale: isHovered ? 1.1 : 1
        }}
        transition={{ duration: 0.5 }}
      >
        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
          isFeatured
            ? 'bg-gradient-to-br from-[#CE4DDB]/30 to-[#A59ADB]/30'
            : 'bg-gradient-to-br from-[#CE4DDB]/20 to-[#A59ADB]/20'
        }`}>
          <Award size={32} className="text-[#A59ADB]" />
        </div>
      </motion.div>

      {/* Certificate info */}
      <div className="relative z-10">
        <motion.h3
          className="text-xl font-bold text-gradient mb-2"
          animate={{ x: isHovered ? 5 : 0 }}
        >
          {certificate.title}
        </motion.h3>
        <p className="text-[#A59ADB] font-semibold mb-2">{certificate.issuer}</p>
        <p className="text-gray-400 text-sm mb-3">{certificate.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 bg-gray-800/50 px-3 py-1 rounded-full">
            {certificate.date}
          </span>
          <motion.div
            animate={{ x: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
            className="flex items-center gap-1 text-[#A59ADB] text-sm"
          >
            <ZoomIn size={16} />
            <span>View</span>
          </motion.div>
        </div>
      </div>

      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          boxShadow: `0 0 30px ${certificate.color}30`
        }}
      />
    </motion.div>
  );
}

// Certificate Viewer Modal (supports both images and PDFs)
function CertificateModal({ certificate, onClose, onNext, onPrev, hasNext, hasPrev }) {
  const isImage = certificate.image !== undefined;
  const fileUrl = isImage ? certificate.image : certificate.pdf;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 md:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", damping: 25 }}
          className="relative w-full max-w-5xl max-h-[90vh] bg-gray-900 rounded-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <h3 className="text-xl font-bold text-gradient">{certificate.title}</h3>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-400" />
            </motion.button>
          </div>

          {/* Content */}
          <div className="p-4 overflow-auto max-h-[calc(90vh-80px)]">
            <div className="bg-white rounded-lg overflow-hidden">
              {isImage ? (
                // Image display
                <img
                  src={fileUrl}
                  alt={certificate.title}
                  className="w-full h-auto object-contain"
                />
              ) : (
                // PDF display
                <object
                  data={fileUrl}
                  type="application/pdf"
                  className="w-full h-[60vh] md:h-[70vh]"
                >
                  <div className="p-8 text-center text-gray-600">
                    <p>Unable to display PDF directly.</p>
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 px-6 py-3 bg-[#A59ADB] text-white rounded-lg hover:bg-[#CE4DDB] transition-colors"
                    >
                      <ExternalLink size={20} />
                      Open in New Tab
                    </a>
                  </div>
                </object>
              )}
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4">
            {hasPrev && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onPrev();
                }}
                className="p-3 bg-[#A59ADB] text-white rounded-full shadow-lg hover:bg-[#CE4DDB] transition-colors"
              >
                <ChevronLeft size={24} />
              </motion.button>
            )}
            {hasNext && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
                className="p-3 bg-[#A59ADB] text-white rounded-full shadow-lg hover:bg-[#CE4DDB] transition-colors"
              >
                <ChevronRight size={24} />
              </motion.button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Certificates() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 60]);
  const y2 = useTransform(scrollY, [0, 500], [0, -40]);

  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [currentList, setCurrentList] = useState('certificates'); // 'certificates', 'appreciation', 'aipro'

  const handleView = (certificate) => {
    setSelectedCertificate(certificate);
  };

  const handleClose = () => {
    setSelectedCertificate(null);
  };

  const handleNext = () => {
    if (currentList === 'certificates') {
      const nextIndex = (selectedIndex + 1) % certificatesData.length;
      setSelectedIndex(nextIndex);
      setSelectedCertificate(certificatesData[nextIndex]);
    } else if (currentList === 'appreciation') {
      const nextIndex = (selectedIndex + 1) % appreciationCertificates.length;
      setSelectedIndex(nextIndex);
      setSelectedCertificate(appreciationCertificates[nextIndex]);
    }
  };

  const handlePrev = () => {
    if (currentList === 'certificates') {
      const prevIndex = (selectedIndex - 1 + certificatesData.length) % certificatesData.length;
      setSelectedIndex(prevIndex);
      setSelectedCertificate(certificatesData[prevIndex]);
    } else if (currentList === 'appreciation') {
      const prevIndex = (selectedIndex - 1 + appreciationCertificates.length) % appreciationCertificates.length;
      setSelectedIndex(prevIndex);
      setSelectedCertificate(appreciationCertificates[prevIndex]);
    }
  };

  const categories = [...new Set(certificatesData.map(c => c.category))];

  return (
    <section id="certificates" className="py-16 md:py-32 relative overflow-visible min-h-screen">
      {/* Background effects */}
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
          {/* Header */}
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
              transition={{ duration: 6, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <Award size={40} className="text-[#A59ADB]" />
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold text-gradient mb-4">
              Certifications
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Professional certifications that validate my expertise and commitment to continuous learning
            </p>
          </motion.div>

          {/* AI Pro Dedicated Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <AIProDedicatedBox
              certificate={aiProCertificate}
              onView={(cert) => {
                setCurrentList('aipro');
                handleView(cert);
              }}
            />
          </motion.div>

          {/* Regular Certificates Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <h3 className="text-3xl font-bold text-gradient mb-8 text-center flex items-center justify-center gap-3">
              <Award size={32} className="text-[#A59ADB]" />
              Course Certificates
            </h3>

            {/* Category filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4 mb-8"
            >
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 rounded-full glass text-[#A59ADB] font-semibold border border-[#A59ADB]/30 hover:border-[#A59ADB] transition-colors"
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>

            {/* Certificates grid */}
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {certificatesData.map((certificate, index) => (
                <CertificateCard
                  key={certificate.id}
                  certificate={certificate}
                  index={index}
                  isFeatured={certificate.isFeatured}
                  onView={(cert) => {
                    const idx = certificatesData.findIndex(c => c.id === cert.id);
                    setSelectedIndex(idx);
                    setCurrentList('certificates');
                    handleView(cert);
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Appreciation Section */}
          {appreciationCertificates.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <h3 className="text-3xl font-bold text-gradient mb-8 text-center flex items-center justify-center gap-3">
                <Trophy size={32} className="text-[#FFD700]" />
                Appreciation & Recognition
              </h3>

              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                {appreciationCertificates.map((certificate, index) => (
                  <CertificateCard
                    key={certificate.id}
                    certificate={certificate}
                    index={index}
                    onView={(cert) => {
                      const idx = appreciationCertificates.findIndex(c => c.id === cert.id);
                      setSelectedIndex(idx);
                      setCurrentList('appreciation');
                      handleView(cert);
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Stats section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: 'Total Certificates', value: certificatesData.length + appreciationCertificates.length + 1 },
              { label: 'Frontend', value: certificatesData.filter(c => c.category === 'Frontend').length },
              { label: 'Backend', value: certificatesData.filter(c => c.category === 'Backend').length },
              { label: 'Appreciation', value: appreciationCertificates.length }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -5, scale: 1.05 }}
                className="glass p-6 rounded-2xl text-center"
              >
                <motion.div
                  className="text-3xl font-bold text-gradient mb-1"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <CertificateModal
            certificate={selectedCertificate}
            onClose={handleClose}
            onNext={handleNext}
            onPrev={handlePrev}
            hasNext={
              currentList === 'certificates'
                ? selectedIndex < certificatesData.length - 1
                : currentList === 'appreciation'
                ? selectedIndex < appreciationCertificates.length - 1
                : false
            }
            hasPrev={selectedIndex > 0}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
