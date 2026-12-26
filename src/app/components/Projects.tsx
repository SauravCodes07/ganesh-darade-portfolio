import { motion } from 'motion/react';
import { ExternalLink, Eye } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CakeCoutureProject } from './CakeCoutureProject';

export function Projects() {
  const projects = [
    {
      title: 'E-Commerce Mobile App',
      description: 'Modern shopping experience with intuitive navigation and seamless checkout flow',
      tags: ['Mobile Design', 'User Flow', 'Prototyping', 'Figma'],
      imageQuery: 'ecommerce mobile app',
    },
    {
      title: 'SaaS Dashboard',
      description: 'Clean and intuitive dashboard design for data visualization and analytics',
      tags: ['Dashboard', 'Data Viz', 'UI Design', 'Design System'],
      imageQuery: 'dashboard interface',
    },
    {
      title: 'Banking App Redesign',
      description: 'Reimagined banking experience focused on accessibility and ease of use',
      tags: ['Fintech', 'UX Research', 'Wireframing', 'Prototyping'],
      imageQuery: 'banking app design',
    },
    {
      title: 'Food Delivery App',
      description: 'Engaging food ordering experience with beautiful visuals and smooth interactions',
      tags: ['Mobile UI', 'User Testing', 'Interaction Design'],
      imageQuery: 'food delivery app',
    },
    {
      title: 'Fitness App Interface',
      description: 'Motivating fitness tracking app with personalized workout plans',
      tags: ['Health & Fitness', 'UI Design', 'Gamification'],
      imageQuery: 'fitness app interface',
    },
    {
      title: 'Social Media Platform',
      description: 'Fresh take on social networking with focus on meaningful connections',
      tags: ['Social', 'User Experience', 'Design Thinking'],
      imageQuery: 'social media app',
    },
  ];

  return (
    <section id="projects" className="py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl mb-6">Featured Projects</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            A showcase of my recent design work across different platforms and industries
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <CakeCoutureProject />
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-900/50 to-blue-900/50">
                <ImageWithFallback
                  src={`https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop`}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl mb-3">{project.title}</h3>
                <p className="text-white/70 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 rounded-full text-sm text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href="#"
                    className="flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-300"
                  >
                    <Eye size={18} />
                    View Case Study
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-300"
                  >
                    <ExternalLink size={18} />
                    Live
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
