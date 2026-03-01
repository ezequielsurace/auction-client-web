import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { CollectionListPage } from '@/features/collections/pages/CollectionListPage';
import { CollectionDetailPage } from '@/features/collections/pages/CollectionDetailPage';
import { AdminPage } from '@/features/admin/pages/AdminPage';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { RegisterPage } from '@/features/auth/pages/RegisterPage';
import { NotFoundPage } from '@/components/NotFoundPage';
import { routes } from '@/constants/routes';

export const router = createBrowserRouter([
  {
    path: routes.root,
    element: <LoginPage />,
  },
  {
    path: routes.home,
    element: <CollectionListPage />,
  },
  {
    path: routes.myCollections,
    element: (
      <ProtectedRoute>
        <AdminPage />
      </ProtectedRoute>
    ),
  },
  {
    path: routes.collections,
    element: <Navigate to={routes.home} replace />,
  },
  {
    path: `${routes.collections}/:id`,
    element: <CollectionDetailPage />,
  },
  {
    path: routes.login,
    element: <LoginPage />,
  },
  {
    path: routes.register,
    element: <RegisterPage />,
  },
  {
    path: routes.notFound,
    element: <NotFoundPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
