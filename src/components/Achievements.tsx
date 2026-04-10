import { motion } from 'framer-motion';
import { Trophy, Award, Star, GraduationCap } from 'lucide-react';
import { achievements } from '../data';

const Achievements = () => {
  const iconMap = {
    trophy: Trophy,
    award: Award,
    star: Star,
    'graduation-cap': GraduationCap,
  };

  return (
    <section id="achievements" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Awards & Recognition
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Recognition for excellence in entrepreneurship, innovation, and academic achievement
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon as keyof typeof iconMap];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full bg-gradient-to-br from-white to-emerald-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-emerald-300">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <Icon className="text-white" size={28} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-navy-900 mb-2">
                        {achievement.title}
                      </h3>
                      <p className="text-emerald-600 font-semibold mb-1">
                        {achievement.organization}
                      </p>
                      <p className="text-slate-500 text-sm font-medium">
                        {achievement.year}
                      </p>
                    </div>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-full shadow-lg">
            <Trophy size={20} />
            <span className="font-semibold">4+ Major Achievements</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
