export const chooseCharacters = () => {
  let characters = [];

  if (process.env.UPPERCASE_LETTERS === "true") {
    characters.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  }
  if (process.env.LOWERCASE_LETTERS === "true") {
    characters.push(..."abcdefghijklmnopqrstuvwxyz");
  }
  if (process.env.NUMBERS === "true") {
    characters.push(..."0123456789");
  }
  if (process.env.SPECIAL_CHARACTER === "true") {
    characters.push(..."!@#$%&*?");
  }
  return characters;
};
