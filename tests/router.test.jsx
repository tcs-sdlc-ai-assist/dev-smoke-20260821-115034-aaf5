import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import RequireAuth from '../src/components/RequireAuth.jsx';
import RequireAdmin from '../src/components/RequireAdmin.jsx';

function ProtectedRoutes({ guard }) { return <MemoryRouter initialEntries={['/protected']}><Routes><Route path="/login" element={<p>Login handoff</p>} /><Route path="/protected" element={guard} /></Routes></MemoryRouter>; }

describe('route guards', () => {
  it('redirects logged-out users from authenticated routes', () => { localStorage.clear(); render(<ProtectedRoutes guard={<RequireAuth><p>Dashboard</p></RequireAuth>} />); expect(screen.getByText('Login handoff')).toBeInTheDocument(); });
  it('admits a valid user to authenticated routes', () => { localStorage.setItem('session', JSON.stringify({ username: 'Lin', role: 'user' })); render(<ProtectedRoutes guard={<RequireAuth><p>Dashboard</p></RequireAuth>} />); expect(screen.getByText('Dashboard')).toBeInTheDocument(); });
  it('redirects a non-admin user from administrator routes', () => { localStorage.setItem('session', JSON.stringify({ username: 'Lin', role: 'user' })); render(<ProtectedRoutes guard={<RequireAdmin><p>Admin panel</p></RequireAdmin>} />); expect(screen.getByText('Login handoff')).toBeInTheDocument(); });
  it('admits an administrator to administrator routes', () => { localStorage.setItem('session', JSON.stringify({ username: 'Ada', role: 'admin' })); render(<ProtectedRoutes guard={<RequireAdmin><p>Admin panel</p></RequireAdmin>} />); expect(screen.getByText('Admin panel')).toBeInTheDocument(); });
});
