import { Link } from 'react-router';
import { ArrowRight, Clock, Users, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export function Home() {
  const stats = [
    { icon: Clock, value: '10k+', label: 'Recipes' },
    { icon: Users, value: '50k+', label: 'Chefs' },
    { icon: TrendingUp, value: '1M+', label: 'Monthly Cooks' },
  ];

  const featured = [
    {
      id: 1,
      title: 'Gourmet Steak Mastery',
      image: 'https://images.unsplash.com/photo-1755811248279-1ab13b7d4384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      time: '45 min',
      difficulty: 'Advanced',
    },
    {
      id: 2,
      title: 'Fine Dining at Home',
      image: 'https://images.unsplash.com/photo-1755811248324-3c9b7c8865fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      time: '60 min',
      difficulty: 'Intermediate',
    },
    {
      id: 3,
      title: 'Artisan Pastry Techniques',
      image: 'https://images.unsplash.com/photo-1775498017681-b95215dd704f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      time: '90 min',
      difficulty: 'Expert',
    },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <div className="relative h-[90vh] overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1761095596755-99ba58997720?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Gourmet food"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        {/* Hero Content */}
        <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-block mb-6 px-6 py-2 backdrop-blur-[25px] bg-primary/20 border border-primary/50 rounded-full"
            >
              <span className="text-primary text-sm font-medium tracking-wide uppercase">
                Premium Culinary Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-7xl md:text-8xl font-bold text-white mb-6 leading-tight tracking-tight"
            >
              Master the Art
              <br />
              <span className="text-primary">of Cooking</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl"
            >
              Elevate your culinary skills with premium recipes, expert techniques,
              and a community of passionate chefs. From simple meals to gourmet masterpieces.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/recipes"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all duration-300 shadow-2xl shadow-primary/50 hover:shadow-primary/70 hover:scale-105"
              >
                <span className="text-lg font-semibold">Explore Recipes</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/discover"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 backdrop-blur-[25px] bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-xl transition-all duration-300"
              >
                <span className="text-lg font-semibold">Discover More</span>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-16 flex flex-wrap gap-8"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/20 backdrop-blur-[25px] border border-primary/30 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">{stat.value}</div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Featured Recipes Section */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-5xl font-bold text-white mb-4">Featured Recipes</h2>
          <p className="text-xl text-gray-400">Curated selections from world-class chefs</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                to={`/recipe/${recipe.id}`}
                className="group block relative overflow-hidden rounded-2xl"
              >
                <div className="aspect-[4/5] relative">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90" />

                  {/* Glass card overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-xl p-5">
                      <h3 className="text-xl font-bold text-white mb-3">{recipe.title}</h3>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-primary font-medium">{recipe.time}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-400">{recipe.difficulty}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl"
        >
          <div className="backdrop-blur-[25px] bg-gradient-to-br from-primary/20 to-primary-dark/20 border border-primary/30 p-16 text-center">
            <h2 className="text-5xl font-bold text-white mb-6">
              Ready to Begin Your Culinary Journey?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Join thousands of home chefs and professionals mastering the art of cooking
            </p>
            <Link
              to="/recipes"
              className="inline-flex items-center gap-3 px-10 py-5 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all duration-300 shadow-2xl shadow-primary/50 hover:shadow-primary/70 hover:scale-105"
            >
              <span className="text-lg font-semibold">Start Cooking Now</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
