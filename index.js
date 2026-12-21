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
    /toothless-random - Gives a random question from a random subject`
  });
});

function decode(text) {
  return text.replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g,">");
}
//science command
app.command("/toothless-science", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://opentdb.com/api.php?amount=1&category=17");
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];
    options.sort(() => Math.random() - 0.5);

    console.log("QUESTION:", question);
    console.log("OPTIONS:", options);
    console.log("CORRECT:", correct);

    await respond({
    text: question
});
  } catch (err) {}

app.action('quiz_answer', async ({ ack, body, client}) => {
  await ack();
  const parts = body.actions[0].value.split('|||');
  const picked = parts[0];
  const correct = parts[1];

  let text = "";
  if (picked === correct) {
    text = `✔ Correct! The answer is *${correct}*`;
  } else {
    text =`❌ Wrong! Correct answer is *${correct}*`
  }

  await client.chat.update({
    channel: body.channel.id,
    ts: body.message.ts,
    text: text,
    blocks: [{ type: "section", text:{ type: "mrkdwn", text: text} }]
  });
});

//math command
app.command("/toothless-math", async ({ ack, respond }) => {
  await ack();

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&category=");
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct  = decode(q.correct_answer);
    const option = [...q.incorrect_answers, q.correct_answer];

  }
})
//english command
app.command("/toothless-english", async ({ ack, respond}) => {
  await ack();

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&category=");
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.question_answer);
    const option = [...q.incorrect_answers, q.correct_answer];

  }
})
//history command
app.command("/toothless-history", async ({ ack, respond}) => {
  await ack();

  try{
    const respnse = await axios.get("https://opentdb.com/api.php?amount=1&category=");
    const q = response.data.results[0];
    const questions = decode(q.question);
    const correct = decode(q.question_answer);
    const option = [...q.incorrect_answers, q.correct_answer];
  }
})

app.commands("/toothless-computer", async ({ ack, respond}) => {
  await ack();

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&category=");
    const q = response.data.results[0];
    const questions = decode(q.question);
    const correct = decode(q.question-answer);
    const option = [...q.incorrect_answers, q.correct_answer];
  }
})
(async () => {
  await app.start();
  console.log("bot is running!");
})();
