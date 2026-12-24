import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { StoreProvider } from '../data/store';
import { JobDetailPage } from './JobDetailPage';

describe('JobDetailPage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('rejects non-PDF/DOCX files and submits valid PDF resume applications', async () => {
    const user = userEvent.setup({ applyAccept: false });
    render(
      <MemoryRouter initialEntries={['/careers/frontend-developer']}>
        <StoreProvider>
          <Routes>
            <Route path="/careers/:slug" element={<JobDetailPage />} />
          </Routes>
        </StoreProvider>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Frontend developer' })).toBeInTheDocument();

    const fileInput = screen.getByLabelText(/Resume/i) as HTMLInputElement;
    const badFile = new File(['bad'], 'avatar.jpg', { type: 'image/jpeg' });
    await user.upload(fileInput, badFile);
    expect(screen.getByText('Only PDF or DOCX files are allowed.')).toBeInTheDocument();

    const goodFile = new File(['valid resume content'], 'candidate.pdf', {
      type: 'application/pdf',
    });
    await user.upload(fileInput, goodFile);

    await user.type(screen.getByLabelText(/Full name/i), 'Rohan Desai');
    await user.type(screen.getByLabelText(/Email/i), 'rohan@example.com');
    await user.type(screen.getByLabelText(/Phone/i), '+91 98765 00000');

    await user.click(screen.getByRole('button', { name: 'Submit application' }));
    expect(screen.getByText('Application submitted')).toBeInTheDocument();
  });
});
