const pokeList = document.querySelector(`#discovered-list`);
const err = document.querySelector('#error');
const success = document.querySelector('#success')
export const renderPokemon = (pokemonObj)=>{
    const li = document.createElement('li');

    const h2 = document.createElement('h2');
    h2.textContent = pokemonObj.name;

    const img = document.createElement('img');
    img.src = pokemonObj.sprite;
    img.alt = pokemonObj.name;

    const info = document.createElement('p');
    info.textContent = pokemonObj.types;

    li.append(h2, img,info);
    pokeList.appendChild(li);
}
export const renderError=(msg)=>{
    err.textContent = msg;
}
export const renderSuccess=(msg)=>{
    success.textContent = msg;
}