import terminalLink from "terminal-link";
import chalk from "chalk";

const link = terminalLink("Google", "https://www.google.com/");

async function handle() {
  if (link === true) {
    console.log(chalk.red("Error on application"));
    return;
  } else {
    console.log(chalk.green("Seu Link foi gerado com sucesso!!\n"));
    console.log(chalk.bgBlue(link));
    return link;
  }
}

export default handle;
