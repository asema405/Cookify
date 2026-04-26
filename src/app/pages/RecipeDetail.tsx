import { useParams, Link } from 'react-router';
import { Clock, Users, Flame, Star, ChefHat, ArrowLeft, Heart, Share2, BookmarkPlus } from 'lucide-react';
import { motion } from 'motion/react';

export function RecipeDetail() {
  const { id } = useParams();

  const recipe = {
    id: id || '1',
    title: 'Wagyu Steak with Seasonal Vegetables',
    image: 'https://images.unsplash.com/photo-1755811248279-1ab13b7d4384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    chef: 'Chef Marcus Chen',
    chefImage: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=150&h=150&fit=crop',
    rating: 4.9,
    reviews: 342,
    time: '45 min',
    servings: 4,
    calories: 650,
    difficulty: 'Advanced',
    description: 'A perfectly seared Wagyu steak paired with vibrant seasonal vegetables, showcasing premium ingredients and refined plating techniques.',
    ingredients: [
      '2 lbs Wagyu ribeye steak',
      '4 tbsp premium olive oil',
      '3 cloves garlic, minced',
      '2 sprigs fresh rosemary',
      '2 sprigs fresh thyme',
      '6 oz baby carrots',
      '6 oz asparagus spears',
      '4 oz cherry tomatoes',
      'Sea salt and black pepper to taste',
      '2 tbsp unsalted butter',
    ],
    instructions: [
      'Remove the Wagyu steak from refrigeration 30 minutes before cooking to bring to room temperature.',
      'Season generously with sea salt and freshly ground black pepper on both sides.',
      'Heat a cast-iron skillet over high heat until smoking. Add olive oil.',
      'Sear the steak for 3-4 minutes on each side for medium-rare, basting with butter and herbs.',
      'Remove steak and let rest for 10 minutes under aluminum foil.',
      'In the same pan, sauté vegetables with garlic until tender-crisp, about 5-7 minutes.',
      'Slice steak against the grain and arrange on plates with vegetables.',
      'Drizzle with pan juices and garnish with fresh herbs.',
    ],
    nutrition: {
      calories: 650,
      protein: '48g',
      carbs: '12g',
      fat: '46g',
      fiber: '4g',
    },
  };

  return (
    <div className="min-h-screen">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <Link
          to="/recipes"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Recipes</span>
        </Link>
      </div>

      {/* Hero Image */}
      <div className="relative h-[60vh] overflow-hidden mb-12">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />

        {/* Action Buttons */}
        <div className="absolute top-6 right-6 flex gap-3">
          <button className="w-12 h-12 backdrop-blur-[25px] bg-background/80 border border-white/20 rounded-full flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
            <Heart className="w-5 h-5 text-white" />
          </button>
          <button className="w-12 h-12 backdrop-blur-[25px] bg-background/80 border border-white/20 rounded-full flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
            <BookmarkPlus className="w-5 h-5 text-white" />
          </button>
          <button className="w-12 h-12 backdrop-blur-[25px] bg-background/80 border border-white/20 rounded-full flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
            <Share2 className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Title and Meta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-lg font-medium mb-4">
                  {recipe.difficulty}
                </span>
                <h1 className="text-5xl font-bold text-white mb-4">{recipe.title}</h1>
                <p className="text-xl text-gray-400 mb-6">{recipe.description}</p>

                {/* Rating and Stats */}
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-primary fill-primary" />
                    <span className="text-white font-semibold">{recipe.rating}</span>
                    <span className="text-gray-400">({recipe.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Clock className="w-5 h-5" />
                    <span>{recipe.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Users className="w-5 h-5" />
                    <span>{recipe.servings} servings</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Flame className="w-5 h-5" />
                    <span>{recipe.calories} cal</span>
                  </div>
                </div>
              </div>

              {/* Chef Info */}
              <div className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl p-6 mb-12">
                <div className="flex items-center gap-4">
                  <img
                    src={recipe.chefImage}
                    alt={recipe.chef}
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-white font-semibold">{recipe.chef}</span>
                      <ChefHat className="w-4 h-4 text-primary" />
                    </div>
                    <p className="text-sm text-gray-400">Michelin-starred Chef</p>
                  </div>
                  <button className="px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all">
                    Follow
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Ingredients */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-white mb-6">Ingredients</h2>
              <div className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl p-6">
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-300">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Instructions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-white mb-6">Instructions</h2>
              <div className="space-y-4">
                {recipe.instructions.map((instruction, index) => (
                  <div
                    key={index}
                    className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl p-6"
                  >
                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/50">
                        <span className="text-white font-bold">{index + 1}</span>
                      </div>
                      <p className="text-gray-300 leading-relaxed pt-1">{instruction}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              {/* Nutrition Facts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="backdrop-blur-[25px] bg-background-secondary/60 border border-glass-border/50 rounded-2xl p-6 mb-6"
              >
                <h3 className="text-xl font-bold text-white mb-6">Nutrition Facts</h3>
                <div className="space-y-4">
                  {Object.entries(recipe.nutrition).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between pb-4 border-b border-white/10 last:border-0 last:pb-0">
                      <span className="text-gray-400 capitalize">{key}</span>
                      <span className="text-white font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="backdrop-blur-[25px] bg-gradient-to-br from-primary/20 to-primary-dark/10 border border-primary/30 rounded-2xl p-6"
              >
                <h3 className="text-xl font-bold text-white mb-4">Ready to Cook?</h3>
                <p className="text-gray-400 mb-6">
                  Save this recipe and add ingredients to your shopping list
                </p>
                <button className="w-full px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all shadow-lg shadow-primary/50 mb-3">
                  Add to Shopping List
                </button>
                <button className="w-full px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/20 text-white rounded-xl transition-all">
                  Share Recipe
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
