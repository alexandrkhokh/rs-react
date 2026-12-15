import { describe, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event/dist/cjs/setup/index.js';
import SearchForm from '../components/SearchForm.tsx';

function setup(initialCity = '') {
  const onSearch = vi.fn();
  const user = userEvent.setup();
  render(<SearchForm initialCity={initialCity} onSearch={onSearch} />);

  return {
    user,
    onSearch,
    input: screen.getByPlaceholderText('Enter City'),
    button: screen.getByRole('button', { name: 'Search' }),
  };
}

describe('SearchForm', () => {
  it('renders input with initial city and submit button', () => {
    const { input, button } = setup('Berlin');

    expect(input).toHaveValue('Berlin');
    expect(button).toBeInTheDocument();
  });

  it('updates input while typing without calling onSearch', async () => {
    const { user, input, onSearch } = setup();

    await user.type(input, 'Paris');

    expect(input).toHaveValue('Paris');
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('calls onSearch with input value on button click', async () => {
    const { user, input, button, onSearch } = setup();

    await user.type(input, 'Berlin');
    await user.click(button);

    expect(onSearch).toHaveBeenCalledExactlyOnceWith('Berlin');
  });
});
