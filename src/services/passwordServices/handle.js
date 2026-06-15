import { chooseCharacters } from "./chooseCharacter.js";

async function handle() {
  let password = "";
  const passwordLength = parseInt(process.env.PASSWORD_LENGTH) || 16;
  const characters = chooseCharacters();

  for (let i = 0; i < passwordLength; i++) {
    const index = Math.floor(Math.random() * characters.length);
    password += characters[index];
  }
  return password;
}

export default handle;
