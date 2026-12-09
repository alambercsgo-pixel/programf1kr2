// Один элемент массива tracks превращается в одну карточку.
const catalog = document.querySelector('#tracks');

for (const track of tracks) {
  const card = document.createElement('article');
  const country = document.createElement('small');
  const title = document.createElement('h3');
  const corner = document.createElement('strong');
  const note = document.createElement('p');

  country.textContent = track.country;
  title.textContent = track.name;
  corner.textContent = track.corner;
  note.textContent = track.note;

  card.append(country, title, corner, note);
  catalog.append(card);
}
