import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/user-card.js';
import { testUsers } from './mocks/random-user-fixtures.js';

const testUser = testUsers[0];

function renderCard(user = testUser) {
  const card = document.createElement('user-card');
  card.user = user;
  document.body.append(card);
  return card;
}

afterEach(() => { // clean up after each test.
  document.body.innerHTML = '';
  vi.unstubAllGlobals();// fetch, window, document
});

describe('user-card', () => {
  it('registers the custom element', () => {
    // Arrange and Act
    const definition = customElements.get('user-card');

    // Assert
    expect(definition).toBeTypeOf('function');
  });

  // Fill these in during class. The component is complete; our job is to
  // prove its public behavior through DOM, property, method, attribute, and
  // event assertions.
  it('renders Shadow DOM content from the user property', () => { // use it.only when test output gets noisy
    // arrange and act
    const card = renderCard();
    // assert
    expect(card.shadowRoot.querySelector('h2').textContent).toBe('Clarence James');
    expect(card.shadowRoot.querySelector('.location').textContent).toBe('Sunshine Coast, Australia');
    expect(card.shadowRoot.querySelector('.about').textContent).toContain('AU contact');
  });

  it('renders a profile image with useful alt text', () => {
    // arrange and act
    const card = renderCard();
    const image = card.shadowRoot.querySelector('img');
    // Assert
    expect(image.getAttribute('src')).toBe('https://randomuser.me/api/portraits/men/75.jpg');
    expect(image.getAttribute('alt')).toBe('Profile photo for Clarence James');
  });

  it('updates the card when the user property changes', () => {
    // arrange
    const card = renderCard();

    // act
    card.user = testUsers[1];

    // assert
    expect(card.getAttribute('user-id')).toBe('aa3aca4b-d139-4ae7-bd65-1d601cdaf3f2');
    expect(card.shadowRoot.querySelector('h2').textContent).toBe('Brayden Silva');
    expect(card.shadowRoot.querySelector('.location').textContent).toBe('Saint Paul, United States');
  });

  it('updates followed state with follow() and unfollow()', () => {
    // arrange
    const card = renderCard();
    const button = card.shadowRoot.querySelector('button');

    // Act
    card.follow();

    /// Assert
    expect(card.followed).toBe(true); // followed state
    expect(card.hasAttribute('followed')).toBe(true);// <user-card followed></user-card>
    expect(button.textContent).toBe('Following');

    // act
    card.unfollow();
    // assert
    expect(card.followed).toBe(false); // followed state
    expect(card.hasAttribute('followed')).toBe(false);// <user-card followed></user-card>
    expect(button.textContent).toBe('Follow');
  });

  it('syncs observed attributes into component state', () => {
    // arrange
    const card = renderCard();
    const image = card.shadowRoot.querySelector('img');

    // act
    card.setAttribute('avatar', 'https://randomuser.me/api/portraits/men/32.jpg');
    card.setAttribute('followed', '');

    // assert
    expect(image.getAttribute('src')).toBe('https://randomuser.me/api/portraits/men/32.jpg');
    expect(card.followed).toBe(true);
    expect(card.shadowRoot.querySelector('button').textContent).toBe('Following');
  });


it('dispatches a bubbling and composed follow-change event', () => {
  // Arrange
  const card = renderCard();
  const listener = vi.fn();
  // Creates a mock function that records whenever it is called
  // and stores the arguments passed to it.

  document.body.addEventListener('follow-change', listener);
  // Registers the mock function as an event listener on document.body.
  // It will listen for follow-change events that reach the body.

  // Act
  card.shadowRoot.querySelector('button').click();
  // Finds the button inside the component's Shadow DOM and simulates a click.
  // This should trigger the component's follow functionality and dispatch an event.

  // Assert
  expect(listener).toHaveBeenCalledTimes(1); // Checks that the event listener was called exactly once.

  const event = listener.mock.calls[0][0];
  // Retrieves the first argument passed to the listener during its first call.
  // The first argument is the dispatched Event object.

  expect(event.detail).toEqual({
    // Checks the custom data (payload) attached to the event.

    id: '2788dcba-54f4-4bc6-9233-a5da11845daa',
    // Checks that the event contains the correct user's unique ID.

    followed: true,
    // Checks that the user's followed state changed to true.
  });

  expect(event.bubbles).toBe(true);
  // Checks that the event can propagate upward through the DOM hierarchy.

  expect(event.composed).toBe(true);
  // Checks that the event can cross the Shadow DOM boundary
  // and reach elements outside the component.
});
  });

