import { motion } from 'framer-motion';
import { Briefcase, Search, GraduationCap } from 'lucide-react';
import { experiences } from '../data';

const Experience = () => {
  const iconMap = {
    work: Briefcase,
    research: Search,
    teaching: GraduationCap,
  };

  const colorMap = {
    work: 'bg-emerald-500',
    research: 'bg-navy-600',
    teaching: 'bg-slate-500',
  };

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-navy-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A journey through cost accounting, academic research, and teaching excellence
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-emerald-200 -ml-px"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const Icon = iconMap[exp.type];
              const bgColor = colorMap[exp.type];
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col`}
                >
                  <div className={`w-full md:w-5/12 ${isEven ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 md:p-8 border border-gray-100 hover:border-emerald-200">
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`${bgColor} p-3 rounded-lg`}>
                          <Icon className="text-white" size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl md:text-2xl font-bold text-navy-900 mb-1">
                            {exp.title}
                          </h3>
                          <p className="text-emerald-600 font-semibold mb-1">
                            {exp.company}
                          </p>
                          <p className="text-slate-500 text-sm">{exp.period}</p>
                        </div>
                      </div>
                      <ul className="space-y-2 text-slate-700">
                        {exp.description.map((desc, descIndex) => (
                          <li key={descIndex} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0"></span>
                            <span className="text-sm md:text-base">{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-emerald-500 rounded-full -ml-2 border-4 border-white shadow-lg z-10 hidden md:block"></div>

                  <div className="w-full md:w-5/12"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
