import { motion } from 'motion/react';
import { Palette, Users, Lightbulb } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: <Palette size={32} />,
      title: 'User-Centered Design',
      description: 'Creating intuitive interfaces that prioritize user needs and deliver exceptional experiences',
    },
    {
      icon: <Users size={32} />,
      title: 'Research & Testing',
      description: 'Conducting thorough user research and usability testing to validate design decisions',
    },
    {
      icon: <Lightbulb size={32} />,
      title: 'Creative Solutions',
      description: 'Solving complex problems with innovative design thinking and creative approaches',
    },
  ];

  return (
    <section id="about" className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl mb-6">About Me</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            I'm a passionate UI/UX designer dedicated to crafting beautiful, user-friendly digital experiences.
            With a focus on human-centered design, I transform complex problems into elegant, intuitive solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105"
            >
              <div className="text-purple-400 mb-4">{feature.icon}</div>
              <h3 className="text-2xl mb-4">{feature.title}</h3>
              <p className="text-white/70">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}