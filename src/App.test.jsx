import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';
import fortunes from './fortunes';

test('starts with a whole cookie and no fortune', () => {
  const { getByRole } = render(<App />);
  expect(getByRole('button')).toHaveTextContent('Break a cookie');
  expect(getByRole('status')).toBeEmptyDOMElement();
});

test('every break gives a listed fortune, never the same one twice running', () => {
  const { getByRole } = render(<App />);
  const clock = vi.spyOn(Date, 'now').mockReturnValue(1000);
  let last = '';
  for (let i = 0; i < 100; i += 1) {
    clock.mockReturnValue(1000 * (i + 2));
    fireEvent.click(getByRole('button'));
    const fortune = getByRole('status').textContent;
    expect(fortunes).toContain(fortune);
    expect(fortune).not.toBe(last);
    last = fortune;
  }
  expect(getByRole('button')).toHaveTextContent('Break another');
  clock.mockRestore();
});

test('a double-click keeps the first fortune', () => {
  const { getByRole } = render(<App />);
  fireEvent.click(getByRole('button'));
  const fortune = getByRole('status').textContent;
  fireEvent.click(getByRole('button'));
  expect(getByRole('status').textContent).toBe(fortune);
});

test('the cookie itself can be broken', () => {
  const { container, getByRole } = render(<App />);
  fireEvent.click(container.querySelector('.whole'));
  expect(getByRole('status')).not.toBeEmptyDOMElement();
});
