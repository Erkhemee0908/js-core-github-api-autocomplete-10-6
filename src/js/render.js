/**
 * Replaces the dropdown items with one <li> per repository.
 * An empty array clears the list, and the CSS :empty rule hides the dropdown.
 *
 * @param {HTMLUListElement} container - The dropdown <ul> element.
 * @param {Array<Object>} repos - Repositories returned by the search.
 * @param {Function} onSelect - Called with the repository when an item is clicked.
 */
export const renderSuggestions = (container, repos, onSelect = () => {}) => {
  container.textContent = '';

  repos.forEach((repo) => {
    const item = document.createElement('li');
    item.textContent = repo.full_name;
    item.addEventListener('click', () => onSelect(repo));
    container.append(item);
  });
};

/**
 * Rebuilds the added repositories list from the selected repos array.
 * Each row shows the name, owner, star count, and a delete button.
 *
 * @param {HTMLUListElement} container - The #added-repos <ul> element.
 * @param {Array<Object>} repos - Simplified repository objects.
 * @param {Function} onDelete - Called with the repository id when delete is clicked.
 */
export const renderAddedRepos = (container, repos, onDelete = () => {}) => {
  container.textContent = '';

  repos.forEach((repo) => {
    const item = document.createElement('li');
    item.className = 'added-repos__item';

    const name = document.createElement('span');
    name.className = 'added-repos__name';
    name.textContent = repo.name;

    const owner = document.createElement('span');
    owner.className = 'added-repos__owner';
    owner.textContent = repo.owner;

    const stars = document.createElement('span');
    stars.className = 'added-repos__stars';
    stars.textContent = `★ ${repo.stars}`;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'added-repos__delete';
    deleteBtn.type = 'button';
    deleteBtn.textContent = '×';
    deleteBtn.addEventListener('click', () => onDelete(repo.id));

    item.append(name, owner, stars, deleteBtn);
    container.append(item);
  });
};

/**
 * Shows a message in the given element, or hides it when text is empty.
 *
 * @param {HTMLElement} element - The message element.
 * @param {string} text - The message to show. An empty string hides the element.
 */
export const showMessage = (element, text = '') => {
  element.textContent = text;
  element.hidden = !text;
};
