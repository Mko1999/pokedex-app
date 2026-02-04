export const getID = (id: number): string => {
  return `00${id}`.slice(-3);
};

const POKEMON_IMAGE_BASE_URL =
  "https://assets.pokemon.com/assets/cms2/img/pokedex/detail";

export const getPokemonImageUrl = (id: number): string => {
  const idString = getID(id);
  return `${POKEMON_IMAGE_BASE_URL}/${idString}.png`;
};

export const getBeautifulID = (a: number): string | number => {
  if (a < 100 && a >= 10) {
    return `0${a}`;
  } else if (a < 10) {
    return `00${a}`;
  } else {
    return a;
  }
};
