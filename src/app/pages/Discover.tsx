import { Link } from 'react-router';
import { TrendingUp, Award, ChefHat, Globe, Heart, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function Discover() {
  const collections = [
    {
      id: 1,
      title: 'Michelin Starred Techniques',
      description: 'Learn from the best chefs in the world',
      image: 'https://images.unsplash.com/photo-1761095596765-c8abe01d3aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      icon: Award,
      recipes: 24,
      tag: 'Premium',
    },
    {
      id: 2,
      title: 'Global Flavors',
      description: 'Explore cuisines from around the world',
      image: 'https://images.unsplash.com/photo-1755811248324-c70c1f10a7fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      icon: Globe,
      recipes: 156,
      tag: 'Popular',
    },
    {
      id: 3,
      title: 'Comfort Food Classics',
      description: 'Timeless recipes that feel like home',
      image: 'https://images.unsplash.com/photo-1755811248299-7a6867dc163d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      icon: Heart,
      recipes: 89,
      tag: 'Trending',
    },
  ];

  const trending = [
    {
      id: 1,
      title: 'Modern Plating Art',
      chef: 'Chef Marcus Chen',
      image: 'https://images.unsplash.com/photo-1775498017681-b95215dd704f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      views: '12.5k',
    },
    {
      id: 2,
      title: 'Chocolate Perfection',
      chef: 'Chef Sarah Williams',
      image: 'https://images.unsplash.com/photo-1761138785146-7b5ad15851b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      views: '18.2k',
    },
    {
      id: 3,
      title: 'Seafood Delicacies',
      chef: 'Chef David Kim',
      image: 'https://images.unsplash.com/photo-1761095596755-99ba58997720?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      views: '9.8k',
    },
    {
      id: 4,
      title: 'Appetizer Excellence',
      chef: 'Chef Isabella Romano',
      image: 'https://images.unsplash.com/photo-1761095596757-db038313df59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      views: '15.3k',
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-2 backdrop-blur-[25px] bg-primary/20 border border-primary/50 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium tracking-wide uppercase text-sm">
              Curated Collections
            </span>
          </div>
          <h1 className="text-6xl font-bold text-white mb-4">Discover Excellence</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Handpicked recipes and techniques from culinary masters
          </p>
        </motion.div>

        {/* Featured Collections */}
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-white mb-8"
          >
            Featured Collections
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {collections.map((collection, index) => {
              const Icon = collection.icon;
              return (
                <motion.div
                  key={collection.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                >
                  <Link
                    to="/recipes"
                    className="group block relative overflow-hidden rounded-2xl h-full"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                      <img
                        src={collection.image}
                        alt={collection.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/95" />

                      {/* Tag */}
                      <div className="absolute top-6 right-6">
                        <div className="backdrop-blur-[25px] bg-primary/90 border border-white/20 rounded-full px-4 py-2">
                          <span className="text-white text-sm font-semibold">{collection.tag}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <div className="backdrop-blur-[25px] bg-background-secondary/70 border border-glass-border/50 rounded-2xl p-6 transform transition-all duration-500 group-hover:border-primary/50">
                          <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-primary/50">
                            <Icon className="w-7 h-7 text-white" />
                          </div>
                          <h3 className="text-2xl font-bold text-white mb-2">{collection.title}</h3>
                          <p className="text-gray-400 mb-4">{collection.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-primary font-semibold">{collection.recipes} recipes</span>
                            <ChefHat className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Trending Now */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <TrendingUp className="w-8 h-8 text-primary" />
            <h2 className="text-4xl font-bold text-white">Trending Now</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trending.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link
                  to={`/recipe/${item.id}`}
                  className="group block"
                >
                  <div className="backdrop-blur-[25px] bg-background-secondary/40 border border-glass-border/50 rounded-2xl overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20">
                    <div className="aspect-square relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-white mb-2 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-400 mb-3">{item.chef}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <TrendingUp className="w-4 h-4" />
                        <span>{item.views} views</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="relative overflow-hidden rounded-3xl">
            <div className="backdrop-blur-[25px] bg-gradient-to-br from-primary/20 via-primary-dark/10 to-background-secondary/40 border border-primary/30 p-16 text-center">
              <h2 className="text-5xl font-bold text-white mb-6">
                Become a Master Chef
              </h2>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                Access exclusive recipes, techniques, and cooking masterclasses from world-renowned chefs
              </p>
              <Link
                to="/recipes"
                className="inline-flex items-center gap-3 px-10 py-5 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all duration-300 shadow-2xl shadow-primary/50 hover:shadow-primary/70 hover:scale-105"
              >
                <span className="text-lg font-semibold">Start Learning</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
