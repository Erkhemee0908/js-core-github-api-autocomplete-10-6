const API_URL = 'https://api.github.com/search/repositories';
const MAX_RESULTS = 5;
const CACHE_TTL = 10 * 60 * 1000; // 10 minutes in milliseconds

// In-memory cache: query -> { items, savedAt }
const cache = new Map();

/**
 * Returns cached items for a query if they are still fresh, otherwise null.
 *
 * @param {string} key - The normalized query.
 * @returns {Array<Object>|null} The cached repositories or null.
 */
const getCached = (key) => {
  const entry = cache.get(key);

  if (!entry) {
    return null;
  }

  if (Date.now() - entry.savedAt > CACHE_TTL) {
    cache.delete(key);
    return null;
  }

  return entry.items;
};

/**
 * Searches GitHub repositories and returns up to 5 results.
 *
 * Results are cached for 10 minutes. Returns an empty array on network errors
 * so the UI keeps working. Throws an AbortError if the request is cancelled,
 * and an Error with a readable message for rate limit and other HTTP errors.
 *
 * @param {string} query - The text typed by the user.
 * @param {AbortSignal} [signal] - Optional signal to cancel the request.
 * @returns {Promise<Array<Object>>} The matching repositories.
 */
export const searchRepositories = async (query, signal) => {
  const key = query.toLowerCase();

  const cached = getCached(key);
  if (cached) {
    return cached;
  }

  const url = `${API_URL}?q=${encodeURIComponent(query)}&per_page=${MAX_RESULTS}`;

  let response;
  try {
    response = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' },
      signal
    });
  } catch (error) {
    // Cancelled requests are not errors for the UI, so let the caller handle them
    if (error.name === 'AbortError') {
      throw error;
    }

    throw new Error(
      'Could not reach GitHub. Check your connection and try again.',
      {
        cause: error
      }
    );
  }

  // GitHub returns 403 (or 429) when the unauthenticated rate limit is exceeded
  if (response.status === 403 || response.status === 429) {
    throw new Error(
      'GitHub rate limit reached. Please wait a minute and try again.'
    );
  }

  if (!response.ok) {
    throw new Error(`GitHub search failed with status ${response.status}.`);
  }

  const data = await response.json();
  const items = (data.items || []).slice(0, MAX_RESULTS);

  cache.set(key, { items, savedAt: Date.now() });

  return items;
};
