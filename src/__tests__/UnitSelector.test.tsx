import { describe, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event/dist/cjs/setup/index.js';
import UnitSelector from '../components/UnitSelector.tsx';

function setup(value: 'metric' | 'imperial' = 'metric') {
  const onChange = vi.fn();
  const user = userEvent.setup();
  const utils = render(<UnitSelector value={value} onChange={onChange} />);

  return { user, onChange, select: screen.getByRole('combobox'), ...utils };
}

describe('UnitSelector', () => {
  it('should render unit systems as options', () => {
    setup();

    const options = screen.getAllByRole('option').map((option) => option.textContent);
    expect(options).toEqual(['metric', 'imperial']);
  });

  it.each(['metric', 'imperial'] as const)('shows "%s" as selected', (value) => {
    const { select } = setup(value);

    expect(select).toHaveValue(value);
  });

  it('calls onChange with selected value', async () => {
    const { user, select, onChange } = setup('metric');

    await user.selectOptions(select, 'imperial');

    expect(onChange).toHaveBeenCalledExactlyOnceWith('imperial');
  });
});
