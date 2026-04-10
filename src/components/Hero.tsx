import { motion } from 'framer-motion';
import { ArrowDown, Mail, FileText, Sparkles } from 'lucide-react';
import { personalInfo } from '../data';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToExperience = () => {
    const element = document.querySelector('#experience');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-navy-50 via-white to-emerald-50 pt-20"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-emerald-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-navy-100 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-navy-900 mb-4 flex items-center justify-center lg:justify-start gap-4">
                {personalInfo.name}
                <motion.span
                  className="inline-block origin-[70%_70%]"
                  animate={{ rotate: [0, 14, -8, 14, -4, 10, 0, 0] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                >
                  👋
                </motion.span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <p className="text-2xl md:text-3xl font-semibold text-gradient mb-6">
                {personalInfo.headline}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto lg:mx-0 mb-12 leading-relaxed">
                {personalInfo.subheadline}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <button
                onClick={scrollToExperience}
                className="group px-8 py-4 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <FileText size={20} />
                View Portfolio
              </button>
              <button
                onClick={scrollToContact}
                className="px-8 py-4 bg-white text-emerald-600 border-2 border-emerald-600 rounded-lg font-semibold hover:bg-emerald-50 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <Mail size={20} />
                Contact Me
              </button>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                animate={{ y: [-15, 15, -15] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400 to-emerald-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>

                <div className="relative w-full h-full rounded-[2rem] md:rounded-[3rem] overflow-hidden border-4 border-white shadow-2xl bg-emerald-50 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img
                    src="../../assets/angg.jpeg"
                    alt={personalInfo.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(personalInfo.name)}&size=512&background=10b981&color=fff`;
                    }}
                  />
                </div>

                <motion.div
                  animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 z-20"
                >
                  <span className="text-3xl">✨</span>
                  <div className="text-left text-sm font-bold text-navy-900 leading-tight">
                    Creative<br />Thinker
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [10, -10, 10], rotate: [5, -5, 5] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1 }}
                  className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl shadow-xl flex items-center gap-3 z-20"
                >
                  <div className="p-2 bg-emerald-100 rounded-full text-emerald-600">
                    <Sparkles size={20} />
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 flex justify-center"
        >
          <div className="inline-flex flex-col items-center gap-2 text-slate-500">
            <span className="text-sm font-medium">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown size={24} className="text-emerald-600" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 p-6 md:p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl max-w-3xl mx-auto border border-white/50"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">
                Education
              </h3>
              <p className="text-lg font-bold text-navy-900">
                {personalInfo.education.degree}
              </p>
              <p className="text-slate-600">{personalInfo.education.university}</p>
              <p className="text-emerald-600 font-semibold mt-1">
                GPA: {personalInfo.education.gpa}
              </p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">
                Specialization
              </h3>
              <p className="text-lg font-bold text-navy-900">
                Cost Accounting & Analysis
              </p>
              <p className="text-slate-600">Financial Strategy</p>
              <p className="text-emerald-600 font-semibold mt-1">
                Research & Innovation
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
