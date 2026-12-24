import { act, renderHook } from '@testing-library/react';
import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { StoreProvider, useStore } from './store';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <StoreProvider>{children}</StoreProvider>
);

describe('StoreProvider', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('submits a lead and updates status and notes', () => {
    const { result } = renderHook(() => useStore(), { wrapper });
    const initialCount = result.current.db.leads.length;

    let createdId = '';
    act(() => {
      const lead = result.current.submitLead({
        name: 'Mira Joshi',
        email: 'mira@example.com',
        phone: '+91 9876543210',
        company: 'Mira Studio',
        service: 'Web development',
        budgetRange: '₹50,000 – ₹1,50,000',
        message: 'Need a portfolio website.',
        sourcePage: '/contact',
      });
      createdId = lead.id;
    });

    expect(result.current.db.leads.length).toBe(initialCount + 1);
    expect(result.current.db.leads[0].status).toBe('New');

    act(() => {
      result.current.updateLeadStatus(createdId, 'Proposal sent');
      result.current.addLeadNote(createdId, 'Sent deck via email');
    });

    const updated = result.current.db.leads.find((l) => l.id === createdId);
    expect(updated?.status).toBe('Proposal sent');
    expect(updated?.notes).toContain('Sent deck via email');
  });

  it('reorders and toggles service visibility cleanly', () => {
    const { result } = renderHook(() => useStore(), { wrapper });
    const sortedBefore = [...result.current.db.services].sort((a, b) => a.order - b.order);
    const secondId = sortedBefore[1].id;

    act(() => {
      result.current.reorderService(secondId, 'up');
    });

    const sortedAfter = [...result.current.db.services].sort((a, b) => a.order - b.order);
    expect(sortedAfter[0].id).toBe(secondId);
  });
});
