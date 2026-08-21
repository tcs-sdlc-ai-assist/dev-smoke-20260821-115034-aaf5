import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import RequireAuth from './components/RequireAuth.jsx';
import RequireAdmin from './components/RequireAdmin.jsx';
import { getSession } from './lib/session.js';
import { routes } from './lib/routes.js';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

/** Compose global navigation and the LLD-defined public and protected SPA routes.
 *
 * Returns:
 *   The browser router application shell.
 */
export default function AppRouter() { const user = getSession(); return <BrowserRouter><Navbar user={user} /><Routes><Route path={routes.home} element={<LandingPage />} /><Route path={routes.login} element={<LoginPage />} /><Route path={routes.dashboard} element={<RequireAuth><DashboardPage /></RequireAuth>} /><Route path={routes.admin} element={<RequireAdmin><AdminPage /></RequireAdmin>} /><Route path="*" element={<NotFoundPage />} /></Routes><Footer /></BrowserRouter>; }
