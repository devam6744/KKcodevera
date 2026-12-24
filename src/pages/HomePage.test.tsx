import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { StoreProvider } from '../data/store';
import { HomePage } from './HomePage';

describe('HomePage', () => {
  it('renders Figma hero copy, bento cards, and promise cards', () => {
    render(
      <MemoryRouter>
        <StoreProvider>
          <HomePage />
        </StoreProvider>
      </MemoryRouter>,
    );

    expect(screen.getByText('Code smart.')).toBeInTheDocument();
    expect(screen.getByText('Create impact.')).toBeInTheDocument();
    expect(screen.getByText('What we build')).toBeInTheDocument();
    expect(screen.getByText('Web development')).toBeInTheDocument();
    expect(screen.getByText('Mobile apps')).toBeInTheDocument();
    expect(screen.getByText('Custom software')).toBeInTheDocument();
    expect(screen.getByText('See it first')).toBeInTheDocument();
    expect(screen.getByText('Weekly updates')).toBeInTheDocument();
    expect(screen.getByText('Support after launch')).toBeInTheDocument();
  });
});
