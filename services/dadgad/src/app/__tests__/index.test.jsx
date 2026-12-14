/**
 * @jest-environment jsdom
 */


import { render, screen } from '@testing-library/react';
import Home from '@/app/page';
import NavBar from '@/app/NavBar';
import { ThemeProvider } from '@/app/ThemeContext';


describe('Home Page', () => {
  it('renders a heading', () => {
    render(<Home />); // Render the Home component

    // Use screen.getByRole to find the heading by its semantic role
    const heading = screen.getByRole('heading', { level: 1 }); // Checks for an h1 tag

    // Assert that the heading is in the document
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Build the ultimate song bracket');
    expect(screen.getByText('Dadgad')).toBeInTheDocument();
  });

  it('renders supporting copy and search CTA', () => {
    render(<Home />);

    expect(
      screen.getByText(/Pick favorites round by round until one track is left standing./i),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Search artists' })).toHaveAttribute(
      'href',
      '/search',
    );
  });

  it('renders navbar', () => {
    render(
      <ThemeProvider>
        <NavBar />
      </ThemeProvider>
    )

    // Find the link by its accessible name (text content) and role
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Search' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'History' })).toBeInTheDocument();
  });
});