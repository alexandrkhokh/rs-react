import { createBrowserRouter } from 'react-router-dom';
import { App } from './App';
import { Layout } from './components/Layout';
import { CartPage } from './pages/CartPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <App />,
      },
      {
        path: 'cart',
        element: <CartPage />,
      },
    ],
  },
]);
