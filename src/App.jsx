import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { fetchProducts } from './api/productsApi';
import Products from './pages/Products';

const RootLayout = () => (
  <>
    <nav style={{ padding: '20px', borderBottom: '1px solid #ccc' }}>
      <a href="/">Главная</a> | <a href="/products">Товары</a> | <a href="/cart">Корзина</a>
    </nav>
    <main><Outlet /></main>
  </>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <div>Упс! Произошла ошибка.</div>, 
    children: [
      { path: "/", element: <h2>Добро пожаловать в наш магазин!</h2> },
      { 
        path: "products", 
        element: <Products />,
        loader: fetchProducts, 
      },
      { path: "cart", element: <h2>Ваша корзина пуста</h2> },
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}