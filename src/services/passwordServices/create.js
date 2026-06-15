import chalk from "chalk";
import handle from "./handle.js";

async function createPasswod() {
  const password = await handle();
  console.log(chalk.greenBright(`Sua PASSWORD foi gerada: ${password}`));
}

export default createPasswod;
