import { render, screen } from '@testing-library/react';
import About from '@/app/about/page';

jest.mock('react-markdown', () => {
  return function MockReactMarkdown({ children }) {
    return <p>{children}</p>;
  };
});

describe('About Page', () => {
  it('renders a heading', () => {
    render(<About />);

    const heading = screen.getByRole('heading', { level: 1 });

    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Welcome to Dadgad');
  });

  it('renders about content', () => {
    render(<About />);

    expect(
      screen.getByText(/Dadgad brings the excitement of March Madness/i),
    ).toBeInTheDocument();
  });
});
