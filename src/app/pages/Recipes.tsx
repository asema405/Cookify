import { Link } from 'react-router';
import { Search, SlidersHorizontal, Clock, Flame, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function Recipes() {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Appetizers'];
  const [activeCategory, setActiveCategory] = useState('All');

  const recipes = [
    {
      id: 1,
      title: 'Wagyu Steak with Seasonal Vegetables',
      image: 'https://images.unsplash.com/photo-1755811248279-1ab13b7d4384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      time: '45 min',
      calories: 650,
      difficulty: 'Advanced',
      rating: 4.9,
      category: 'Dinner',
    },
    {
      id: 2,
      title: 'Mediterranean Feast Platter',
      image: 'https://images.unsplash.com/photo-1755811248324-3c9b7c8865fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      time: '60 min',
      calories: 450,
      difficulty: 'Intermediate',
      rating: 4.8,
      category: 'Lunch',
    },
    {
      id: 3,
      title: 'Artisan Pastry Creation',
      image: 'https://images.unsplash.com/photo-1775498017681-b95215dd704f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      time: '90 min',
      calories: 320,
      difficulty: 'Expert',
      rating: 5.0,
      category: 'Desserts',
    },
    {
      id: 4,
      title: 'Family Style Dinner Spread',
      image: 'https://images.unsplash.com/photo-1755811248324-c70c1f10a7fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      time: '75 min',
      calories: 580,
      difficulty: 'Intermediate',
      rating: 4.7,
      category: 'Dinner',
    },
    {
      id: 5,
      title: 'Perfectly Seared Ribeye',
      image: 'https://images.unsplash.com/photo-1755811248299-7a6867dc163d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      time: '40 min',
      calories: 720,
      difficulty: 'Advanced',
      rating: 4.9,
      category: 'Dinner',
    },
    {
      id: 6,
      title: 'Gourmet Shrimp Toast',
      image: 'https://images.unsplash.com/photo-1761095596757-db038313df59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      time: '25 min',
      calories: 280,
      difficulty: 'Beginner',
      rating: 4.6,
      category: 'Appetizers',
    },
    {
      id: 7,
      title: 'Professional Plating Techniques',
      image: 'https://images.unsplash.com/photo-1761095596765-c8abe01d3aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      time: '120 min',
      calories: 420,
      difficulty: 'Expert',
      rating: 5.0,
      category: 'Dinner',
    },
    {
      id: 8,
      title: 'Seafood Masterclass',
      image: 'https://images.unsplash.com/photo-1761095596755-99ba58997720?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      time: '55 min',
      calories: 380,
      difficulty: 'Advanced',
      rating: 4.8,
      category: 'Dinner',
    },
    {
      id: 9,
      title: 'Decadent Chocolate Dessert',
      image: 'https://images.unsplash.com/photo-1761138785146-7b5ad15851b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      time: '45 min',
      calories: 520,
      difficulty: 'Intermediate',
      rating: 4.9,
      category: 'Desserts',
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
          className="mb-12"
        >
          <h1 className="text-6xl font-bold text-white mb-4">Recipe Collection</h1>
          <p className="text-xl text-gray-400">
            Explore our curated selection of premium recipes
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl p-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search recipes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-background-tertiary/60 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </div>

              {/* Filter Button */}
              <button className="flex items-center gap-2 px-6 py-3 bg-background-tertiary/60 border border-white/10 hover:border-primary/50 rounded-xl text-white transition-all">
                <SlidersHorizontal className="w-5 h-5" />
                <span>Filters</span>
              </button>
            </div>

            {/* Categories */}
            <div className="mt-6 flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 rounded-xl transition-all duration-300 ${
                    activeCategory === category
                      ? 'bg-primary text-white shadow-lg shadow-primary/50'
                      : 'bg-background-tertiary/40 text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Recipe Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Link
                to={`/recipe/${recipe.id}`}
                className="group block relative overflow-hidden rounded-2xl h-full"
              >
                <div className="backdrop-blur-[25px] bg-background-secondary/40 border border-glass-border/50 rounded-2xl overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20 h-full">
                  {/* Image */}
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 backdrop-blur-[25px] bg-background/80 border border-white/20 rounded-full px-3 py-1 flex items-center gap-1">
                      <Star className="w-4 h-4 text-primary fill-primary" />
                      <span className="text-sm text-white font-medium">{recipe.rating}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                      {recipe.title}
                    </h3>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Clock className="w-4 h-4" />
                        <span>{recipe.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Flame className="w-4 h-4" />
                        <span>{recipe.calories} cal</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10">
                      <span className="inline-block px-3 py-1 bg-primary/20 text-primary rounded-lg text-sm font-medium">
                        {recipe.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
