export const getRandomPokemon = async()=>{
    const id = Math.floor(Math.random()*150)+1;
    try{
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        if(!response.ok){
            throw new Error(`Fetch failed. ${response.status} ${response.statusText}`);
        }
        let data = await response.json();
        let types =data.types.map((type)=>type.type.name).join(', ');
        let pokemonObj={
            name: data.name,
            types: types,
            sprite:data.sprites.front_default
        }
        return {data: pokemonObj,error: null}
    }catch(error){
        return{data: null, error};
    }
}