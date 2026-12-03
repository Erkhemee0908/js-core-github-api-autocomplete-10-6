import '../scss/style.scss';
import { debounce } from './debounce.js';
import { searchRepositories } from './api.js';
import { renderSuggestions, renderAddedRepos, showMessage } from './render.js';

// ---------- Globals ----------

const DEBOUNCE_DELAY = 250;

const input = document.getElementById('search__input');
const suggestions = document.getElementById('search__suggestions');
const message = document.getElementById('search__message');
const addedList = document.getElementById('added-repos');

// Repositories the user has added, in simplified form
const selectedRepos = [];

let latestQuery = '';
let controller = null;

// Wrapped in an arrow so runSearch can be defined below without a reference error
const debouncedSearch = debounce((query) => runSearch(query), DEBOUNCE_DELAY);

// ---------- Main logic ----------

/**
 * Fetches suggestions for the query and renders them.
 * Cancels the previous request, ignores outdated responses, and shows
 * a readable message when the request fails.
 *
 * @param {string} query - The trimmed search text.
 */
const runSearch = async (query) => {
  // The input may have changed while the debounce timer was running
  if (query !== input.value.trim()) {
    return;
  }

  // Cancel the previous request before starting a new one
  if (controller) {
    controller.abort();
  }

  controller = new AbortController();
  latestQuery = query;

  try {
    const repos = await searchRepositories(query, controller.signal);

    // Ignore responses for queries the user has already changed
    if (query !== latestQuery) {
      return;
    }

    showMessage(message, '');
    renderSuggestions(suggestions, repos, addRepository);
  } catch (error) {
    // Aborted requests and outdated errors are not shown to the user
    if (error.name === 'AbortError' || query !== latestQuery) {
      return;
    }

    renderSuggestions(suggestions, []);
    showMessage(message, error.message);
  }
};

/**
 * Adds a repository to selectedRepos when a suggestion is clicked.
 * Skips duplicates, clears the input, hides the dropdown, and re-renders the list.
 *
 * @param {Object} repo - The repository returned by the GitHub search.
 */
const addRepository = (repo) => {
  const alreadyAdded = selectedRepos.some((item) => item.id === repo.id);

  if (!alreadyAdded) {
    selectedRepos.push({
      id: repo.id,
      name: repo.name,
      owner: repo.owner.login,
      stars: repo.stargazers_count
    });
  }

  input.value = '';
  closeSuggestions();
  renderAddedRepos(addedList, selectedRepos, removeRepository);
};

/**
 * Removes a repository from selectedRepos by id and re-renders the list.
 *
 * @param {number} id - The GitHub repository id.
 */
const removeRepository = (id) => {
  const index = selectedRepos.findIndex((item) => item.id === id);

  if (index !== -1) {
    selectedRepos.splice(index, 1);
  }

  renderAddedRepos(addedList, selectedRepos, removeRepository);
};

// ---------- Helpers ----------

/**
 * Hides the dropdown and message, and cancels any pending search so late responses are ignored.
 */
const closeSuggestions = () => {
  latestQuery = '';

  if (controller) {
    controller.abort();
  }

  renderSuggestions(suggestions, []);
  showMessage(message, '');
};

// ---------- Event listeners ----------

input.addEventListener('input', () => {
  const query = input.value.trim();

  if (!query) {
    closeSuggestions();
    return;
  }

  debouncedSearch(query);
});

input.addEventListener('focus', () => {
  const query = input.value.trim();

  if (query) {
    runSearch(query);
  }
});

// Close the dropdown when the user clicks anywhere outside the search box
document.addEventListener('click', (event) => {
  const clickedInside =
    input.contains(event.target) || suggestions.contains(event.target);

  if (!clickedInside) {
    closeSuggestions();
  }
});

// ---------- Initialization ----------

renderAddedRepos(addedList, selectedRepos, removeRepository);
