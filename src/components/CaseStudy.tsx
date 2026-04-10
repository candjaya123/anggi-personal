import { motion } from 'framer-motion';
import { FileText, Target, CheckCircle, Wrench } from 'lucide-react';
import { caseStudy } from '../data';

const CaseStudy = () => {
  return (
    <section id="case-study" className="py-20 bg-gradient-to-br from-navy-900 to-navy-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 rounded-full mb-6">
            <FileText size={20} className="text-emerald-400" />
            <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wide">
              Featured Project
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {caseStudy.title}
          </h2>
          <p className="text-xl text-emerald-400 font-semibold mb-2">
            {caseStudy.client}
          </p>
          <p className="text-slate-300">{caseStudy.period}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-emerald-500 rounded-lg">
                  <Target size={24} />
                </div>
                <h3 className="text-2xl font-bold">Project Overview</h3>
              </div>
              <p className="text-slate-200 leading-relaxed">
                {caseStudy.description}
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-emerald-500 rounded-lg">
                  <Wrench size={24} />
                </div>
                <h3 className="text-2xl font-bold">Technologies Used</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {caseStudy.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg border border-emerald-500/30 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-emerald-500 rounded-lg">
                  <CheckCircle size={24} />
                </div>
                <h3 className="text-2xl font-bold">Key Outcomes</h3>
              </div>
              <ul className="space-y-4">
                {caseStudy.outcomes.map((outcome, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3 bg-white/5 p-4 rounded-lg"
                  >
                    <CheckCircle size={20} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-200">{outcome}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-emerald-500 to-emerald-600 p-6 rounded-2xl shadow-2xl">
            <p className="text-white font-bold text-lg mb-1">
              Project Impact
            </p>
            <p className="text-white/90 text-sm">
              Delivered measurable improvements in financial operations and staff efficiency
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudy;
