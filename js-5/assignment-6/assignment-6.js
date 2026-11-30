const form = document.querySelector('form');
const queryInput = document.querySelector('#query');
const resultsContainer = document.querySelector('#results');

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  const value = queryInput.value.trim();
  const response = await fetch(`https://api.chucknorris.io/jokes/search?query=${encodeURIComponent(value)}`);
  const data = await response.json();

  resultsContainer.innerHTML = '';

  for (const joke of data.result) {
    const article = document.createElement('article');
    const paragraph = document.createElement('p');
    paragraph.textContent = joke.value;
    article.appendChild(paragraph);
    resultsContainer.appendChild(article);
  }
});