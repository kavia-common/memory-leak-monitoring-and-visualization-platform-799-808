import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app shell', () => {
  render(<App />);
  const branding = screen.getByText(/ML Monitor/i);
  expect(branding).toBeInTheDocument();
});
