// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portnode title', () => {
    render(<App />);
    const titleElement = screen.getByText(/portnode/i);
    expect(titleElement).toBeInTheDocument();
});
