const form = document.querySelector('form');
const queryInput = document.querySelector('#query');

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  const value = queryInput.value.trim();
  const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(value)}`);
  const data = await response.json();
  console.log(data);
});