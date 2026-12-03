/**
 * Replaces the dropdown items with one button per repository, wrapped in an <li>.
 * An empty array clears the list, and the CSS :empty rule hides the dropdown.
 *
 * @param {HTMLUListElement} container - The dropdown <ul> element.
 * @param {Array<Object>} repos - Repositories returned by the search.
 * @param {Function} onSelect - Called with the repository when a suggestion is chosen.
 */
export const renderSuggestions = (container, repos, onSelect = () => {}) => {
  container.textContent = '';

  repos.forEach((repo) => {
    const item = document.createElement('li');

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'search__suggestion';
    button.textContent = repo.name;
    button.addEventListener('click', () => onSelect(repo));

    item.append(button);
    container.append(item);
  });
};
/**
 * Rebuilds the added repositories list from the selected repos array.
 * Each card shows the labeled name, owner, and star count, plus a delete button.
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

    const info = document.createElement('div');
    info.className = 'added-repos__info';

    const lines = [
      `Name: ${repo.name}`,
      `Owner: ${repo.owner}`,
      `Stars: ${repo.stars}`
    ];

    lines.forEach((text) => {
      const line = document.createElement('p');
      line.className = 'added-repos__line';
      line.textContent = text;
      info.append(line);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'added-repos__delete';
    deleteBtn.type = 'button';
    deleteBtn.setAttribute('aria-label', `Delete ${repo.name}`);
    deleteBtn.addEventListener('click', () => onDelete(repo.id));

    item.append(info, deleteBtn);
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
