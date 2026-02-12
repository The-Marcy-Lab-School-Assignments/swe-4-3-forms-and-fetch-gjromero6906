import './style.css'
import {getRandomPokemon,postDiscoveredPokemon} from './fetch-helpers.js';
import {renderPokemon,renderError,renderSuccess} from './dom-helpers.js';

const button = document.getElementById('discover-button');

async function getAndRenderPokemon(){
 const {data, error} = await getRandomPokemon();
  if (error) {
    renderError(error.message);
    return;
  } else {
    renderPokemon(data);
    renderSuccess(`${data.name} was discovered!`);
    document.getElementById('name').value = data.name;
    document.getElementById('types').value = data.types;
  }
}
getAndRenderPokemon();
button.addEventListener('click', getAndRenderPokemon);
const form = document.getElementById('capture-form');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  const formValues = {
    name: formData.get('name'),
    types: formData.get('types'),
    isFavorite: formData.get('isFavorite') ? true : false
  };

  const { data, error } = await postDiscoveredPokemon(formValues);

  if (error) {
    renderSuccess('');
    renderError("Error: unable to capture Pokémon. Please try again later");
    return;
  }

  renderError('');
  renderSuccess(`${formValues.name} has been captured!`);
  form.reset();
});

