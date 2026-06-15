import chalk from "chalk";
import prompt from "prompt";


const mainPrompt = [
    {
        name:"select",
        description: chalk.blue("Escolha uma ferramenta de geração: 1) Para QRCODE. 2) Para PASSWORD. 3) Para LINK"),
        pattern:/^[1-3]+$/,
        message:chalk.red.italic("Escolha entre 1 e 3"), 
        required:true,
    }
]

export default mainPrompt;