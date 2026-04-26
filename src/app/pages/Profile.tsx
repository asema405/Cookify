import { Settings, Award, BookmarkPlus, ChefHat, TrendingUp, Heart, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';

export function Profile() {
  const userStats = [
    { icon: ChefHat, value: '42', label: 'Recipes Created' },
    { icon: Heart, value: '1,247', label: 'Favorites' },
    { icon: Award, value: '18', label: 'Badges Earned' },
    { icon: TrendingUp, value: '5,823', label: 'Profile Views' },
  ];

  const badges = [
    { id: 1, name: 'Master Chef', icon: '👨‍🍳', description: 'Created 50+ recipes' },
    { id: 2, name: 'Early Adopter', icon: '🌟', description: 'Joined in first month' },
    { id: 3, name: 'Community Leader', icon: '🏆', description: '1000+ followers' },
    { id: 4, name: 'Recipe Expert', icon: '📖', description: 'Highly rated recipes' },
  ];

  const savedRecipes = [
    {
      id: 1,
      title: 'Gourmet Steak',
      image: 'https://images.unsplash.com/photo-1755811248279-1ab13b7d4384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    },
    {
      id: 2,
      title: 'Fine Dining Platter',
      image: 'https://images.unsplash.com/photo-1755811248324-3c9b7c8865fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    },
    {
      id: 3,
      title: 'Artisan Pastry',
      image: 'https://images.unsplash.com/photo-1775498017681-b95215dd704f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    },
    {
      id: 4,
      title: 'Chocolate Dessert',
      image: 'https://images.unsplash.com/photo-1761138785146-7b5ad15851b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    },
  ];

  const recentActivity = [
    { action: 'Created a new recipe', item: 'Beef Wellington', time: '2 days ago' },
    { action: 'Earned a badge', item: 'Master Chef', time: '5 days ago' },
    { action: 'Saved a recipe', item: 'French Macarons', time: '1 week ago' },
    { action: 'Followed a chef', item: 'Chef Marcus Chen', time: '2 weeks ago' },
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl p-8 mb-12"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=150&h=150&fit=crop"
                alt="Profile"
                className="w-32 h-32 rounded-2xl object-cover border-4 border-primary shadow-2xl shadow-primary/50"
              />
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center border-4 border-background-secondary">
                <ChefHat className="w-5 h-5 text-white" />
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-white mb-2">Alex Thompson</h1>
                  <p className="text-lg text-gray-400">@alexthompson • Home Chef</p>
                </div>
                <button className="p-3 backdrop-blur-[25px] bg-white/5 hover:bg-white/10 border border-white/20 rounded-xl transition-all">
                  <Settings className="w-5 h-5 text-white" />
                </button>
              </div>
              <p className="text-gray-300 mb-6 max-w-2xl">
                Passionate home chef exploring global cuisines. Love experimenting with flavors
                and sharing recipes with the community. 🍳
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all">
                  Edit Profile
                </button>
                <button className="px-6 py-2 backdrop-blur-[25px] bg-white/5 hover:bg-white/10 border border-white/20 text-white rounded-xl transition-all">
                  Share Profile
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {userStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl p-6 text-center"
              >
                <div className="w-12 h-12 bg-primary/20 border border-primary/30 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-white mb-6">Achievements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {badges.map((badge) => (
                  <div
                    key={badge.id}
                    className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl p-6 hover:border-primary/50 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-primary/20 border border-primary/30 rounded-2xl flex items-center justify-center text-3xl">
                        {badge.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-white mb-1">{badge.name}</h3>
                        <p className="text-sm text-gray-400">{badge.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Saved Recipes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-white">Saved Recipes</h2>
                <Link to="/recipes" className="text-primary hover:text-primary-light transition-colors">
                  View All
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {savedRecipes.map((recipe) => (
                  <Link
                    key={recipe.id}
                    to={`/recipe/${recipe.id}`}
                    className="group block relative overflow-hidden rounded-xl aspect-square"
                  >
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <h3 className="text-white text-sm font-semibold">{recipe.title}</h3>
                    </div>
                    <div className="absolute top-2 right-2 w-8 h-8 backdrop-blur-[25px] bg-background/80 border border-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <BookmarkPlus className="w-4 h-4 text-white" />
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl p-6 mb-6"
              >
                <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="pb-4 border-b border-white/10 last:border-0 last:pb-0">
                      <p className="text-sm text-gray-400 mb-1">{activity.action}</p>
                      <p className="text-white font-medium mb-1">{activity.item}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="backdrop-blur-[25px] bg-gradient-to-br from-primary/20 to-primary-dark/10 border border-primary/30 rounded-2xl p-6"
              >
                <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link
                    to="/recipes"
                    className="w-full px-4 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <ChefHat className="w-5 h-5" />
                    <span>Create Recipe</span>
                  </Link>
                  <button className="w-full px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/20 text-white rounded-xl transition-all flex items-center justify-center gap-2">
                    <Share2 className="w-5 h-5" />
                    <span>Share Profile</span>
                  </button>
                  <button className="w-full px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/20 text-white rounded-xl transition-all flex items-center justify-center gap-2">
                    <Settings className="w-5 h-5" />
                    <span>Settings</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
