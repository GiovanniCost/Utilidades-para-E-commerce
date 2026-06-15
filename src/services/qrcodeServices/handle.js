import chalk from "chalk";
import qrcd from "qrcode-terminal";

async function handle(err, rersult) {
  if (err) {
    console.log(chalk.red("Error on application"));
    return;
  }
  const isSmall = rersult.type == 2;

  qrcd.generate(rersult.link, { small: isSmall }, (qrcode) => {
    console.log(chalk.green("Seu QRCODE foi gerado com sucesso!!\n"));
    console.log(qrcode);
  });
}

export default handle;
