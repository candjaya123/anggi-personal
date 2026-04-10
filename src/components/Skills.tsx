import { motion } from 'framer-motion';
import { Code, BookOpen, Lightbulb } from 'lucide-react';
import { skills } from '../data';

const Skills = () => {
  const iconMap = {
    'Technical Skills': Code,
    'Academic Excellence': BookOpen,
    'Creative & Soft Skills': Lightbulb,
  };

  const colorMap = {
    'Technical Skills': 'from-emerald-500 to-emerald-600',
    'Academic Excellence': 'from-navy-600 to-navy-700',
    'Creative & Soft Skills': 'from-slate-500 to-slate-600',
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A comprehensive blend of technical proficiency, academic rigor, and creative innovation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((skillCategory, index) => {
            const Icon = iconMap[skillCategory.category as keyof typeof iconMap];
            const gradient = colorMap[skillCategory.category as keyof typeof colorMap];

            return (
              <motion.div
                key={skillCategory.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-emerald-200">
                  <div className={`w-16 h-16 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white" size={32} />
                  </div>

                  <h3 className="text-2xl font-bold text-navy-900 mb-6">
                    {skillCategory.category}
                  </h3>

                  <ul className="space-y-3">
                    {skillCategory.items.map((skill, skillIndex) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.1 + skillIndex * 0.05 }}
                        className="flex items-start gap-2 text-slate-700"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0"></span>
                        <span>{skill}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
