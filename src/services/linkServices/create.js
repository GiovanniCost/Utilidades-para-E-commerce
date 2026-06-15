import chalk from "chalk";
import handle from "./handle.js";

async function createLink() {
  const link = await handle();
  console.log(chalk.greenBright(`Clique aqui: ${link}`));
  return link;
}

export default createLink;
