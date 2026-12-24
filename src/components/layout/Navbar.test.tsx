import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { StoreProvider } from '../../data/store';
import { Navbar } from './Navbar';

describe('Navbar', () => {
  it('renders KK CodeVera brand and all Figma navigation links', () => {
    render(
      <MemoryRouter>
        <StoreProvider>
          <Navbar onOpenSearch={vi.fn()} />
        </StoreProvider>
      </MemoryRouter>,
    );

    expect(screen.getByText('CodeVera')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Services' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Industries' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Work' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Process' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Careers' })).toBeInTheDocument();
  });

  it('opens and closes the slide-out menu drawer', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <StoreProvider>
          <Navbar onOpenSearch={vi.fn()} />
        </StoreProvider>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: 'Open full navigation menu' }));
    expect(screen.getByRole('dialog', { name: 'Site menu' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Staff Admin Panel' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(
      () => {
        expect(screen.queryByRole('dialog', { name: 'Site menu' })).not.toBeInTheDocument();
      },
      { timeout: 2500 },
    );
  });
});
