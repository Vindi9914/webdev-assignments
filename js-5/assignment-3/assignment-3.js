const form = document.querySelector('form');
const queryInput = document.querySelector('#query');
const resultsContainer = document.querySelector('#results');

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  const value = queryInput.value.trim();
  const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(value)}`);
  const data = await response.json();

  resultsContainer.innerHTML = '';

  for (const item of data) {
    const show = item.show;
    const article = document.createElement('article');

    const title = document.createElement('h2');
    title.textContent = show.name;

    const link = document.createElement('a');
    link.href = show.url;
    link.target = '_blank';
    link.textContent = show.url;

    const image = document.createElement('img');
    image.src = show.image?.medium ?? '';
    image.alt = show.name ?? '';

    const summary = document.createElement('div');
    summary.innerHTML = show.summary ?? '';

    article.append(title, link, image, summary);
    resultsContainer.appendChild(article);
  }
});