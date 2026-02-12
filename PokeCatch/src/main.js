import './style.css'
import {getRandomPokemon} from './fetch-helpers.js';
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
  }
}
 getAndRenderPokemon();
  button.addEventListener('click', getAndRenderPokemon);
