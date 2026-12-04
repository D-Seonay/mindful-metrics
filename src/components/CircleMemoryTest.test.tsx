import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CircleMemoryTest from './CircleMemoryTest';
import React from 'react';

// Mock audio engine and sound assets
vi.mock('@/hooks/useSoundSystem', () => ({
  useSoundSystem: () => ({
    playSound: vi.fn(),
  }),
}));

// Mock useToast
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: vi.fn(),
  }),
}));

// Without a LocaleProvider the component renders its English strings.
const startName = /^start test$/i;
const skipName = /skip memorization/i;

describe('CircleMemoryTest', () => {
  it('skips memorization phase when clicking the skip button', async () => {
    render(<CircleMemoryTest />);

    fireEvent.click(screen.getByRole('button', { name: startName }));

    // Memorize phase: the skip button is offered
    // (screens cross-fade, so wait for the next one to mount)
    const skipButton = await screen.findByRole('button', { name: skipName });
    fireEvent.click(skipButton);

    // Guess phase: the hue slider is shown and the skip button is gone
    expect(await screen.findByText(/^hue$/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: skipName })).not.toBeInTheDocument();
  });

  it('skips memorization phase when pressing Space key', async () => {
    render(<CircleMemoryTest />);

    fireEvent.click(screen.getByRole('button', { name: startName }));

    await screen.findByRole('button', { name: skipName });

    fireEvent.keyDown(window, { key: ' ', code: 'Space' });

    expect(await screen.findByText(/^hue$/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: skipName })).not.toBeInTheDocument();
  });
});
