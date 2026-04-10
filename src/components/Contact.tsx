import { motion } from 'framer-motion';
import { Mail, Linkedin, Instagram, Heart } from 'lucide-react';
import { personalInfo } from '../data';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Let's Connect
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Ready to collaborate on your next project? I'd love to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.a
                href={`mailto:${personalInfo.email}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-4 p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl hover:shadow-lg transition-all duration-300 group"
              >
                <div className="p-4 bg-emerald-500 rounded-full group-hover:bg-emerald-600 transition-colors">
                  <Mail size={28} className="text-white" />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-navy-900 mb-1">Email</h3>
                  <p className="text-sm text-slate-600 break-all">
                    {personalInfo.email}
                  </p>
                </div>
              </motion.a>

              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-4 p-6 bg-gradient-to-br from-navy-50 to-navy-100 rounded-2xl hover:shadow-lg transition-all duration-300 group"
              >
                <div className="p-4 bg-navy-600 rounded-full group-hover:bg-navy-700 transition-colors">
                  <Linkedin size={28} className="text-white" />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-navy-900 mb-1">LinkedIn</h3>
                  <p className="text-sm text-slate-600">
                    Connect professionally
                  </p>
                </div>
              </motion.a>

              <motion.a
                href={personalInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-4 p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl hover:shadow-lg transition-all duration-300 group"
              >
                <div className="p-4 bg-slate-600 rounded-full group-hover:bg-slate-700 transition-colors">
                  <Instagram size={28} className="text-white" />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-navy-900 mb-1">Instagram</h3>
                  <p className="text-sm text-slate-600">
                    Follow my journey
                  </p>
                </div>
              </motion.a>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-12 text-center"
            >
              <p className="text-slate-600 text-lg">
                Open to opportunities in Cost Accounting, Financial Analysis, and Research
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <footer className="mt-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-slate-600 text-sm flex items-center gap-2"
            >
              Made with <Heart size={16} className="text-emerald-500" /> by {personalInfo.name}
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-slate-500 text-sm"
            >
              © {new Date().getFullYear()} All rights reserved.
            </motion.p>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
