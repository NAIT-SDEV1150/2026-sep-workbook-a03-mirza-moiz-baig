import { describe, expect, it } from 'vitest';
import '../src/user-card.js';

describe('user-card in Vitest Browser Mode', () => {
  it('renders in a real browser preview provider session', () => {
    const card = document.createElement('user-card');
    card.user = {
      id: 'browser-user',
      name: 'Browser User',
      avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
      location: 'Browser City',
      about: 'Checks the component in Browser Mode.',
    };

    document.body.append(card);

    expect(card.shadowRoot.querySelector('h2').textContent).toBe('Browser User');
    expect(card.shadowRoot.querySelector('button').textContent).toBe('Follow');
  });
});
