import { motion } from 'motion/react';

export function Skills() {
  const skillCategories = [
    {
      category: 'Design Tools',
      skills: [
        { name: 'Figma', level: 95 },
        { name: 'Blender', level: 88 },
        { name: 'Framer', level: 90 },
        { name: 'Spline', level: 85 },
        { name: 'Photoshop', level: 92 },
      ],
    },
    {
      category: 'UI/UX Skills',
      skills: [
        { name: 'Wireframing', level: 95 },
        { name: 'Prototyping', level: 93 },
        { name: 'User Research', level: 88 },
        { name: 'Usability Testing', level: 85 },
        { name: 'Information Architecture', level: 90 },
      ],
    },
    {
      category: 'Design Systems',
      skills: [
        { name: 'Component Libraries', level: 92 },
        { name: 'Design Tokens', level: 88 },
        { name: 'Style Guides', level: 90 },
        { name: 'Accessibility (WCAG)', level: 85 },
        { name: 'Responsive Design', level: 95 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl mb-6">Skills & Expertise</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Design tools and methodologies I use to create exceptional user experiences
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl mb-6 text-purple-400">{category.category}</h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-white/90">{skill.name}</span>
                      <span className="text-white/60">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}