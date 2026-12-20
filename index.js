const axios = require("axios");

require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/toothless-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

//Command list
app.command("/toothless-help", async ({ ack, respond}) => {
  await ack();
  await respond({
    text:
    `Available Commands:
    /toothless-ping - Check bot latency
    /toothless-hello - Greetinggs
    /toothless-biology - Give a random biology question
    /toothless-chemistry - Give a random chemistry question
    /toothless-physics - Gives a random physics question
    /toothless-math - Gives a random math question
    /toothless-english - Gives a random english/literature question
    /toothless-history - Gives a random history question
    /tootless-computer - Gives a random computer/ict question
    /toothless-geography - Gives a random geography question
    /toothless-art - Gives a random art question
    /toothless-random - Gives a random question from any subject `
  })
})
(async () => {
  await app.start();
  console.log("bot is running!");
})();
