import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the app heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/game dev manager/i);
  expect(headingElement).toBeInTheDocument();
});
