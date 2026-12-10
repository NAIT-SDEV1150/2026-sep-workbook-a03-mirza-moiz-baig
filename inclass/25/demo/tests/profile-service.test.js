import { afterEach, describe, expect, it, vi } from 'vitest';
import { http, HttpResponse } from 'msw';
import { fetchUserProfiles, mapRandomUser } from '../src/profile-service.js';
import { randomUserApiUrl, randomUserResponse, testUsers } from './mocks/random-user-fixtures.js';
import { server } from './mocks/server.js';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('profile service', () => {
  it('maps Random User API data into the user-card data shape', () => {
    // Arrange
    const randomUser = randomUserResponse.results[0];

    // Act
    const user = mapRandomUser(randomUser);

    // Assert
    expect(user).toEqual(testUsers[0]);
  });

  // Fill these in during class. Start with the smallest direct fetch stub,
  // then move to MSW so the service can call the real Random User URL while
  // the test still receives deterministic data.
  it('can replace fetch with a stub during a test', async () => {
    // arrange
    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok: true,
      json: async () => ({ results: [randomUserResponse.results[0]]}),
    })))
    // Act
    const profile = await fetchUserProfiles(1);
    // Assert
    expect(profile).toEqual([testUsers[0]]);
    const requestURL = fetch.mock.calls[0][0];
    expect(requestURL.origin + requestURL.pathname).toBe(randomUserApiUrl);
    expect(requestURL.searchParams.get('results')).toBe('1');
    expect(requestURL.searchParams.get('inc')).toBe('name,location,email,login,picture,nat');
  });

  it('returns mapped profile data from a mocked Random User API response', async () => {
    // arrange is handled by msw
    // act
    const profiles = await fetchUserProfiles();
    // assert
    expect(profiles).toEqual(testUsers);
  })

  it('throws when the mocked Random User API response is not ok', async () => {
    // arrange
    server.use( // registers an MSW handler
      http.get(randomUserApiUrl, () => new HttpResponse(null, { status:503 }))
    );
    // new HttpResponse creates a simulated HTTP response
    //status:503, server unavailable

    // act
    const action = () => fetchUserProfiles();

    // assert
    await expect(action).rejects.toThrow('Could not load random users.');
  });
});
