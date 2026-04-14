import React from 'react'
import { createBrowserRouter } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import { LoginPage } from '../pages/LoginPage';
import { RegistationPage } from '../pages/RegistationPage';
import { MainLayout } from '../layouts/MainLayout';
import { CartPage } from '../pages/CartPage';

export const Router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "about",
                element: <AboutPage />,
            },
            {
                path: "login",
                element: <LoginPage />,
            },
            {
                path: "registation",
                element: <RegistationPage />,
            },
            {
                path: "cart",
                element: <CartPage />,
            },
        ]
    }
]);
