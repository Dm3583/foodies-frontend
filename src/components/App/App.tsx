import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from '../Layout/Layout';
import Loader from '../Loader/Loader';
import PrivateRoute from '../PrivateRoute/PrivateRoute';

// Routes are connected through lazy loading.
const HomePage = lazy(() => import('../../pages/HomePage/HomePage'));
const CategoryPage = lazy(
  () => import('../../pages/CategoryPage/CategoryPage'),
);
const RecipePage = lazy(() => import('../../pages/RecipePage/RecipePage'));
const AddRecipePage = lazy(
  () => import('../../pages/AddRecipePage/AddRecipePage'),
);
const UserPage = lazy(() => import('../../pages/UserPage/UserPage'));
const NotFoundPage = lazy(
  () => import('../../pages/NotFoundPage/NotFoundPage'),
);

export default function App() {
  return (
    <>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path='category/:categoryName' element={<CategoryPage />} />
            <Route path='recipe/:recipeId' element={<RecipePage />} />
            <Route
              path='recipe/add'
              element={
                <PrivateRoute>
                  <AddRecipePage />
                </PrivateRoute>
              }
            />
            <Route
              path='user/:userId'
              element={
                <PrivateRoute>
                  <UserPage />
                </PrivateRoute>
              }
            />
            <Route path='*' element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
      <Toaster position='top-center' />
    </>
  );
}
