import { Users, MessageSquare, Award, TrendingUp, Heart, ChefHat } from 'lucide-react';
import { motion } from 'motion/react';

export function Community() {
  const stats = [
    { icon: Users, value: '50,000+', label: 'Active Members' },
    { icon: ChefHat, value: '2,500+', label: 'Expert Chefs' },
    { icon: MessageSquare, value: '100k+', label: 'Recipes Shared' },
    { icon: Award, value: '1,200+', label: 'Awards Won' },
  ];

  const topChefs = [
    {
      id: 1,
      name: 'Chef Marcus Chen',
      specialty: 'Modern Asian Fusion',
      image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=150&h=150&fit=crop',
      followers: '12.5k',
      recipes: 156,
    },
    {
      id: 2,
      name: 'Chef Sarah Williams',
      specialty: 'French Patisserie',
      image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=150&h=150&fit=crop',
      followers: '18.2k',
      recipes: 203,
    },
    {
      id: 3,
      name: 'Chef David Kim',
      specialty: 'Mediterranean Cuisine',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop',
      followers: '9.8k',
      recipes: 124,
    },
    {
      id: 4,
      name: 'Chef Isabella Romano',
      specialty: 'Italian Classics',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop',
      followers: '15.3k',
      recipes: 178,
    },
  ];

  const recentActivity = [
    {
      id: 1,
      user: 'Alex Thompson',
      action: 'shared a new recipe',
      recipe: 'Artisan Sourdough Bread',
      time: '2 hours ago',
      likes: 234,
    },
    {
      id: 2,
      user: 'Maria Garcia',
      action: 'achieved',
      recipe: 'Master Chef Badge',
      time: '5 hours ago',
      likes: 567,
    },
    {
      id: 3,
      user: 'James Wilson',
      action: 'shared a new recipe',
      recipe: 'Lobster Thermidor',
      time: '8 hours ago',
      likes: 189,
    },
    {
      id: 4,
      user: 'Sophie Laurent',
      action: 'completed a challenge',
      recipe: '30-Day Dessert Challenge',
      time: '12 hours ago',
      likes: 445,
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
            <Users className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium tracking-wide uppercase text-sm">
              Join the Community
            </span>
          </div>
          <h1 className="text-6xl font-bold text-white mb-4">Cookify Community</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Connect with passionate chefs, share your creations, and learn together
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-primary/20 border border-primary/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>

        {/* Top Chefs */}
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-8"
          >
            Top Chefs This Month
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topChefs.map((chef, index) => (
              <motion.div
                key={chef.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="group backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl p-6 text-center transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20">
                  <div className="relative inline-block mb-4">
                    <img
                      src={chef.image}
                      alt={chef.name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-primary/50"
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center border-2 border-background-secondary">
                      <Award className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                    {chef.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">{chef.specialty}</p>
                  <div className="flex items-center justify-center gap-4 text-sm mb-4">
                    <div>
                      <div className="text-white font-semibold">{chef.followers}</div>
                      <div className="text-gray-500">Followers</div>
                    </div>
                    <div className="w-px h-10 bg-white/10" />
                    <div>
                      <div className="text-white font-semibold">{chef.recipes}</div>
                      <div className="text-gray-500">Recipes</div>
                    </div>
                  </div>
                  <button className="w-full px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all">
                    Follow
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-8"
          >
            Recent Activity
          </motion.h2>

          <div className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl overflow-hidden">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="p-6 border-b border-white/10 last:border-0 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold">
                        {activity.user.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-white">
                        <span className="font-semibold">{activity.user}</span>
                        {' '}
                        <span className="text-gray-400">{activity.action}</span>
                        {' '}
                        <span className="text-primary">{activity.recipe}</span>
                      </p>
                      <p className="text-sm text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Heart className="w-5 h-5" />
                    <span>{activity.likes}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Join CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1755811248324-c70c1f10a7fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
              alt="Community"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60" />
            <div className="relative backdrop-blur-[25px] p-16">
              <div className="max-w-2xl">
                <h2 className="text-5xl font-bold text-white mb-6">
                  Share Your Culinary Journey
                </h2>
                <p className="text-xl text-gray-300 mb-10">
                  Join thousands of chefs sharing recipes, tips, and inspiration.
                  Your next masterpiece starts here.
                </p>
                <button className="px-10 py-5 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all duration-300 shadow-2xl shadow-primary/50 hover:shadow-primary/70 hover:scale-105">
                  <span className="text-lg font-semibold">Join the Community</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
