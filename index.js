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
    /toothless-science - Gives science subject questions. E.g bio,chem
    /toothless-math - Gives a random math question
    /toothless-english - Gives a random english/literature question
    /toothless-history - Gives a random history question
    /tootless-computer - Gives a random computer/ict question
    /toothless-geography - Gives a random geography question
    /toothless-art - Gives a random art question
    /toothless-random - Gives a random question from any subject`
  });
});

function decode(text) {
  return text.replace(/quot;/g,'"').replace(/&#039;/g,"'").replace(/&amp;/g, "&");
}
//science command
app.command("/toothless-science", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://opentdb.com/api.php?amount=1&category=17");
    const question = response.data.results[0];
    await respond({ text: ` Science questions:\n${decode(question.question)}`}); 
  } catch (err) {
    await respond({ text: "Failed to load question"});
  }
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();
