import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import Navbar from '../src/components/Navbar.jsx';
import LatestPostsPreview from '../src/components/LatestPostsPreview.jsx';
import LandingPage from '../src/pages/LandingPage.jsx';

describe('public navigation components', () => {
  it('shows public login navigation when logged out', () => { render(<MemoryRouter><Navbar user={null} /></MemoryRouter>); expect(screen.getByText('Log in')).toBeInTheDocument(); expect(screen.queryByText('Admin')).not.toBeInTheDocument(); });
  it('shows administrator link and accessible avatar for an administrator', () => { render(<MemoryRouter><Navbar user={{ username: 'Ada', role: 'admin' }} /></MemoryRouter>); expect(screen.getByText('Admin')).toBeInTheDocument(); expect(screen.getByLabelText('Admin avatar')).toBeInTheDocument(); });
  it('renders a no-posts fallback', () => { render(<LatestPostsPreview posts={[]} />); expect(screen.getByText(/No posts available/)).toBeInTheDocument(); });
  it('renders post author information', () => { render(<LatestPostsPreview posts={[{ id: 'one', title: 'Hello', author: { username: 'Lin', role: 'user' } }]} />); expect(screen.getByText('Hello')).toBeInTheDocument(); expect(screen.getByText('Lin')).toBeInTheDocument(); });
  it('renders the landing hero from empty storage', () => { localStorage.clear(); render(<MemoryRouter><LandingPage /></MemoryRouter>); expect(screen.getByRole('heading', { name: /Read, write/ })).toBeInTheDocument(); });
});
