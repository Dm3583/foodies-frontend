import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from '../Layout/Layout';
import Loader from '../Loader/Loader';
import PrivateRoute from '../PrivateRoute/PrivateRoute';
import UserPageSkeleton from '../../pages/UserPage/UserPageSkeleton/UserPageSkeleton';
import AddRecipePageSkeleton from '../../pages/AddRecipePage/AddRecipePageSkeleton/AddRecipePageSkeleton';
// HomePage is eager so the landing page renders its own skeletons on the
// first paint — no lazy fallback frame, so the footer does not jump.
import HomePage from '../../pages/HomePage/HomePage';

// Other routes are connected through lazy loading.
const RecipePage = lazy(() => import('../../pages/RecipePage/RecipePage'));
const AddRecipePage = lazy(
  () => import('../../pages/AddRecipePage/AddRecipePage'),
);
const EditRecipePage = lazy(
  () => import('../../pages/EditRecipePage/EditRecipePage'),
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
            <Route path='recipe/:recipeId' element={<RecipePage />} />
            <Route
              path='recipe/:recipeId/edit'
              element={
                <Suspense fallback={<AddRecipePageSkeleton />}>
                  <PrivateRoute fallback={<AddRecipePageSkeleton />}>
                    <EditRecipePage />
                  </PrivateRoute>
                </Suspense>
              }
            />
            <Route
              path='recipe/add'
              element={
                <Suspense fallback={<AddRecipePageSkeleton />}>
                  <PrivateRoute fallback={<AddRecipePageSkeleton />}>
                    <AddRecipePage />
                  </PrivateRoute>
                </Suspense>
              }
            />
            <Route
              path='user/:userId'
              element={
                <Suspense fallback={<UserPageSkeleton />}>
                  <PrivateRoute fallback={<UserPageSkeleton />}>
                    <UserPage />
                  </PrivateRoute>
                </Suspense>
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
