import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App (fondasi)', () => {
  it('menampilkan judul dan kerangka dashboard keuangan', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Catatan Keuangan Pribadi' })).toBeInTheDocument();
    expect(screen.getByText('Dashboard Keuangan')).toBeInTheDocument();
    expect(screen.getByText('Fondasi Proyek Siap')).toBeInTheDocument();
  });
});
