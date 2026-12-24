import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { StoreProvider } from '../../data/store';
import { AdminDashboard } from './AdminDashboard';
import { AdminLayout } from './AdminLayout';
import { AdminLoginPage } from './AdminLoginPage';
import { LeadsManager } from './LeadsManager';

describe('Admin Panel', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('logs in as HR role and hides Admin-only settings module', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/admin/login']}>
        <StoreProvider>
          <Routes>
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
            </Route>
          </Routes>
        </StoreProvider>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: /HR/i }));
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Jobs & Applications/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Settings & Users/i })).not.toBeInTheDocument();
  });

  it('updates lead status in LeadsManager', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/admin/leads']}>
        <StoreProvider>
          <LeadsManager />
        </StoreProvider>
      </MemoryRouter>,
    );

    const statusSelect = screen.getByLabelText('Status') as HTMLSelectElement;
    await user.selectOptions(statusSelect, 'Won');
    expect(statusSelect.value).toBe('Won');
  });
});
