import chalk from "chalk";
import prompt from "prompt";

const promptQRcode = [
  {
    name: "link",
    description: chalk.yellow("Digite a o link para gerar seu QR CODE"),
  },

  {
    name: "type",
    description: chalk.yellow(
      "Qual formato você deseja seu QR CODE? 1- Imagem. 2- Terminal",
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red("Digite somente 1 ou 2."),
    required: true,
  },
];

export default promptQRcode;
