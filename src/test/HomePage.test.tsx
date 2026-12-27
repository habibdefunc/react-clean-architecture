import { render, screen } from '@testing-library/react';
import { HomePage } from '@/pages/HomePage';

describe('HomePage', () => {
  it('renders Hello React heading', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { name: /hello react/i })).toBeInTheDocument();
  });
});
