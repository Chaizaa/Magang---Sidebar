// src/routes/AppRoutes.jsx
import React, { lazy } from 'react';
import { Navigate, Outlet, useLocation } from "react-router-dom";
import AppShell from '../components/AppShell'; // Layout utama

// Lazy load semua komponen halaman
const HomePage = lazy(() => import('../pages/HomePage'));
const Collection = lazy(() => import('../pages/Collection'));
const IndibizSales = lazy(() => import('../pages/IndibizSales'));
const PksDps = lazy(() => import('../pages/PksDps'));
const ProfilingCC = lazy(() => import('../pages/Productivity'));
const RevenueRegional = lazy(() => import('../pages/Revenue/Regional'));
const RevenueSegmen = lazy(() => import('../pages/Revenue/Segmen'));
const AoOgp = lazy(() => import('../pages/RevenueAssurance/AoOgp'));
const Sodomoro = lazy(() => import('../pages/RevenueAssurance/Sodomoro'));
const SalesRegional = lazy(() => import('../pages/Sales/Regional'));
const SalesSegmen = lazy(() => import('../pages/Sales/Segmen'));
const SalesFunnel = lazy(() => import('../pages/SalesFunnel'));
const Nipnas = lazy(() => import('../pages/Search/SearchNipnas'));
const Sid = lazy(() => import('../pages/Search/SearchSid'));
const ThematicSolution = lazy(() => import('../pages/ThematicSolution'));

// --- Wrapper Components untuk Redirect ---

const createRouteWrapper = (basePath, redirectTo) => {
    return function RouteWrapper() {
        const location = useLocation();
        if (location.pathname === basePath) {
            return <Navigate to={redirectTo} replace />;
        }
        return <Outlet />;
    };
};

const RevenueRouteWrapper = createRouteWrapper('/revenue', '/revenue/segmen');
const SalesRouteWrapper = createRouteWrapper('/sales', '/sales/segmen');
const ProductivityRouteWrapper = createRouteWrapper('/productivity', '/productivity');
const RevenueAssuranceRouteWrapper = createRouteWrapper('/revenue-assurance', '/revenue-assurance/ao-ogp');
const SearchRouteWrapper = createRouteWrapper('/search', '/search/nipnas');


// --- Konfigurasi Rute Utama ---

const AppRoutes = [
    {
        path: '/',
        name: 'main',
        Component: AppShell,
        routes: [
            {
                index: true,
                name: 'home',
                Component: HomePage,
                isLazy: true,
            },
            {
                path: 'revenue',
                name: 'revenue-wrapper',
                Component: RevenueRouteWrapper,
                routes: [
                    { path: 'segmen', name: 'revenue-segmen', Component: RevenueSegmen, isLazy: true },
                    { path: 'regional', name: 'revenue-regional', Component: RevenueRegional, isLazy: true },
                ]
            },
            {
                path: 'sales',
                name: 'sales-wrapper',
                Component: SalesRouteWrapper,
                routes: [
                    { path: 'segmen', name: 'sales-segmen', Component: SalesSegmen, isLazy: true },
                    { path: 'regional', name: 'sales-regional', Component: SalesRegional, isLazy: true },
                ]
            },
            {
                path: 'collection',
                name: 'collection',
                Component: Collection,
                isLazy: true,
            },
            {
                path: 'sales-funnel',
                name: 'sales-funnel',
                Component: SalesFunnel,
                isLazy: true,
            },
            {
                path: 'productivity',
                name: 'productivity-wrapper',
                Component: ProductivityRouteWrapper,
                routes: [
                    { path: 'profiling-cc', name: 'productivity-profiling', Component: ProfilingCC, isLazy: true },
                ]
            },
            {
                path: 'revenue-assurance',
                name: 'revenue-assurance-wrapper',
                Component: RevenueAssuranceRouteWrapper,
                routes: [
                    { path: 'ao-ogp', name: 'revenue-assurance-ao-ogp', Component: AoOgp, isLazy: true },
                    { path: 'sodomoro', name: 'revenue-assurance-sodomoro', Component: Sodomoro, isLazy: true },
                ]
            },
            {
                path: 'search',
                name: 'search-wrapper',
                Component: SearchRouteWrapper,
                routes: [
                    { path: 'nipnas', name: 'search-nipnas', Component: Nipnas, isLazy: true },
                    { path: 'sid', name: 'search-sid', Component: Sid, isLazy: true },
                ]
            },
            {
                path: 'indibiz-sales',
                name: 'indibiz-sales',
                Component: IndibizSales,
                isLazy: true,
            },
            {
                path: 'pks-dps',
                name: 'pks-dps',
                Component: PksDps,
                isLazy: true,
            },
            {
                path: 'thematic-solution',
                name: 'thematic-solution',
                Component: ThematicSolution,
                isLazy: true,
            },
            {
                path: '*',
                name: '404',
                Component: () => <h1 className="text-xl text-red-500">404 Halaman Tidak Ditemukan</h1>,
            },
        ],
    },
];

export default AppRoutes;