// src/routes/index.jsx
import React, { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import appRoutes from './AppRoutes';

// Placeholder untuk logic otentikasi di masa depan
const useAuth = () => ({ isAuthenticated: false });

// --- Komponen Wrapper Baru ---
// Komponen ini valid untuk memanggil Hooks karena merupakan Function Component.
const RouteElementWrapper = ({ route }) => {
    // Properti dari objek rute
    const { requireAuth, isLazy, Component, props = {} } = route;

    // Hook sekarang dipanggil di tempat yang benar
    const { isAuthenticated } = useAuth();

    // Tentukan elemen yang akan dirender berdasarkan otentikasi
    let element = requireAuth && !isAuthenticated
        ? <h1>Halaman ini memerlukan login</h1> // Atau <Navigate to="/login" />
        : <Component {...props} />;

    // Bungkus dengan Suspense jika komponen menggunakan lazy loading
    if (isLazy) {
        element = (
            <Suspense fallback={<div style={{ padding: '24px' }}>Memuat Halaman...</div>}>
                {element}
            </Suspense>
        );
    }

    return element;
};


// --- Fungsi Render Rute (disederhanakan) ---
// Fungsi ini sekarang hanya fokus membangun struktur <Route>
const renderRoute = (route) => {
    // Fungsi rekursif untuk rute anak (jika ada)
    const renderNestedRoutes = (routes) => {
        return routes ? routes.map(renderRoute) : null;
    };

    return (
        <Route
            path={route.index ? undefined : route.path}
            index={route.index}
            key={route.name}
            // Prop 'element' sekarang memanggil komponen wrapper kita
            element={<RouteElementWrapper route={route} />}
        >
            {route.routes && renderNestedRoutes(route.routes)}
        </Route>
    );
};


// --- Komponen Halaman Utama ---
const Page = () => {
    return <Routes>{appRoutes.map(renderRoute)}</Routes>;
};

export default Page;