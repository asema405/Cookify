import { createBrowserRouter } from 'react-router';
import { Root } from './components/Root';
import { Home } from './pages/Home';
import { Recipes } from './pages/Recipes';
import { Discover } from './pages/Discover';
import { RecipeDetail } from './pages/RecipeDetail';
import { Community } from './pages/Community';
import { Profile } from './pages/Profile';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'recipes', Component: Recipes },
      { path: 'discover', Component: Discover },
      { path: 'recipe/:id', Component: RecipeDetail },
      { path: 'community', Component: Community },
      { path: 'profile', Component: Profile },
    ],
  },
]);
