import prompt from "prompt";
import mainPrompt from "./prompt/prompt-main.js";
import createQRcode from "./services/qrcodeServices/create.js";
import createPasswod from "./services/passwordServices/create.js";
import createLink from "./services/linkServices/create.js";
import chalk from "chalk";

async function main() {
  prompt.start();
  prompt.get(mainPrompt, async (err, result) => {
    if (result.select == 1) await createQRcode();
    if (result.select == 2) await createPasswod();
    if (result.select == 3) await createLink();
  });
}

main();
