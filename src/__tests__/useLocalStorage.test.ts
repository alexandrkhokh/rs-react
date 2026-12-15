import { renderHook, act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useLocalStorage from '../hooks/useLocalStorage';

const setup = <T>(key: string, initial: T) => renderHook(() => useLocalStorage<T>(key, initial));

function mockSetItemFailure() {
  const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('QuotaExceeded');
  });
  return errorSpy;
}

function describeReading() {
  describe('reading', () => {
    it('returns initial value when key is not in localStorage', () => {
      const { result } = setup('key', 'default');
      expect(result.current[0]).toBe('default');
    });

    it('reads existing value from localStorage', () => {
      localStorage.setItem('searchQuery', JSON.stringify('pikachu'));
      const { result } = setup('searchQuery', '');
      expect(result.current[0]).toBe('pikachu');
    });

    it('returns null for non-existent key with null initial value', () => {
      const { result } = setup<string | null>('nonExistentKey', null);
      expect(result.current[0]).toBeNull();
    });
  });
}

function describeWriting() {
  describe('writing', () => {
    it('updates state and persists to localStorage on set', () => {
      const { result } = setup('searchQuery', '');

      act(() => result.current[1]('charizard'));

      expect(result.current[0]).toBe('charizard');
      expect(localStorage.getItem('searchQuery')).toBe('"charizard"');
    });

    it('keeps state and logs error when localStorage write fails', () => {
      const { result } = setup('key', '');
      const errorSpy = mockSetItemFailure();

      act(() => result.current[1]('value'));

      expect(result.current[0]).toBe('value');
      expect(errorSpy).toHaveBeenCalledWith(
        'Error on save data in localStorage',
        expect.any(Error),
      );
    });
  });
}

describe('useLocalStorage', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  describeReading();
  describeWriting();
});
