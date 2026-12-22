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
    /toothless-government - Ggives a random government/politics question
    /toothless-general - Gives random questions from general knowledge
    /toothless-random - Gives a random question from a random subjects or other things`
  });
});

function decode(text) {
  return text.replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g,">");
}
//science command
app.command("/toothless-science", async ({ ack, body, client, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple&category=17");
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];
    options.sort(() => Math.random() - 0.5);

    await client.chat.postMessage({
      channel: body.channel_id,
      text: question,
      blocks: [
      {
        type: "section",
        text: { type: "mrkdwn", text: `*QUIZ*\n${question}` } 
      },
      {
        type: "actions",
        elements: options.map((opt, i) => ({
          type: "button",
          text: { type: "plain_text", text: decode(opt).slice(0, 70) },
          value: decode(opt) + "|||" + correct +"|||" + question,
          action_id: `quiz_answer_${i}`
        }))
      }
    ]
});
  } catch (err) {
    console.error("REAL ERROR:", err.data || err.stack || err)
  }
});

//math command
app.command("/toothless-math", async ({ ack, body, client, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple&category=19");
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];
    options.sort(() => Math.random() - 0.5);

    await client.chat.postMessage({
      channel: body.channel_id,
      text: question,
      blocks: [
      {
        type: "section",
        text: { type: "mrkdwn", text: `*QUIZ*\n${question}` } 
      },
      {
        type: "actions",
        elements: options.map((opt, i) => ({
          type: "button",
          text: { type: "plain_text", text: decode(opt).slice(0, 70) },
          value: decode(opt) + "|||" + correct +"|||" + question,
          action_id: `quiz_answer_${i}`
        }))
      }
    ]
});
  } catch (err) {
    console.error("REAL ERROR:", err.data || err.stack || err)
  }
});

//english command
app.command("/toothless-english", async ({ ack, body, client, respond}) => {
  await ack();

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple&category=10");
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];
    options.sort(() => Math.random() - 0.5);

    await client.chat.postMessage({
      channel: body.channel_id,
      text: question,
      blocks: [
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ*\n${question}`}
        },
        {
          type: "actions",
          elements: options.map((opt, i) => ({
            type: "button",
            text: { type: "plain_text", text: decode(opt).slice(0, 70) },
            value: decode(opt) + "|||" + correct + "|||" + question,
            action_id: `quiz_answer_${i}`
          }))
        }
      ]
  });
  } catch (err) {
    console.error("REAL ERROR:", err.data || err.stack || err)
  }
});


//history command
app.command("/toothless-history", async ({ ack, body, client, respond}) => {
  await ack();

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple&category=23");
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];
    options.sort(() => Math.random() - 0.5);

    await client.chat.postMessage({
      channel: body.channel_id,
      text: question,
      blocks: [
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ*\n${question}`}
        },
        {
          type: "actions",
          elements: options.map((opt, i) => ({
            type: "button",
            text: { type: "plain_text", text: decode(opt).slice(0, 70) },
            value: decode(opt) + "|||" + correct + "|||" + question,
            action_id: `quiz_answer_${i}`
          }))
        }
      ]
  });
  } catch (err) {
    console.error("REAL ERROR:", err.data || err.stack || err)
  }
});

//computer command
app.command("/toothless-computer", async ({ ack, body, client, respond}) => {
  await ack();

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple&category=18");
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];
    options.sort(() => Math.random() - 0.5);

    await client.chat.postMessage({
      channel: body.channel_id,
      text: question,
      blocks: [
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ*\n${question}`}
        },
        {
          type: "actions",
          elements: options.map((opt, i) => ({
            type: "button",
            text: { type: "plain_text", text: decode(opt).slice(0, 70) },
            value: decode(opt) + "|||" + correct + "|||" + question,
            action_id: `quiz_answer_${i}`
          }))
        }
      ]
  });
  } catch (err) {
    console.error("REAL ERROR:", err.data || err.stack || err)
  }
});

//geography command
app.command("/toothless-history", async ({ ack, body, client, respond}) => {
  await ack();

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple&category=23");
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];
    options.sort(() => Math.random() - 0.5);

    await client.chat.postMessage({
      channel: body.channel_id,
      text: question,
      blocks: [
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ*\n${question}`}
        },
        {
          type: "actions",
          elements: options.map((opt, i) => ({
            type: "button",
            text: { type: "plain_text", text: decode(opt).slice(0, 70) },
            value: decode(opt) + "|||" + correct + "|||" + question,
            action_id: `quiz_answer_${i}`
          }))
        }
      ]
  });
  } catch (err) {
    console.error("REAL ERROR:", err.data || err.stack || err)
  }
});

//computer command
app.command("/toothless-geography", async ({ ack, body, client, respond}) => {
  await ack();

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple&category=22");
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];
    options.sort(() => Math.random() - 0.5);

    await client.chat.postMessage({
      channel: body.channel_id,
      text: question,
      blocks: [
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ*\n${question}`}
        },
        {
          type: "actions",
          elements: options.map((opt, i) => ({
            type: "button",
            text: { type: "plain_text", text: decode(opt).slice(0, 70) },
            value: decode(opt) + "|||" + correct + "|||" + question,
            action_id: `quiz_answer_${i}`
          }))
        }
      ]
  });
  } catch (err) {
    console.error("REAL ERROR:", err.data || err.stack || err)
  }
});

//art command
app.command("/toothless-art", async ({ ack, body, client, respond}) => {
  await ack;

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple&category=25")
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];

    await client.chat.postMessage({
      channel: body.channel_id,
      text: question,
      blocks: [
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ\n${question}`}
        },
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ\n${question}`}
        },
        {
          type: "actions",
          elements: options.map((opt, i) => ({
            type: "button",
            text: { type: "plain_text", text: decode(opt).slice(0, 70) },
            value: decode(opt) + "|||" + correct + "|||" + question,
            action_id: `quiz_answer_${i}`
          }))
        }
      ]
    });
  } catch (err) {
    console.error("REAL ERROR:", err.data || err.stack || err)
  }
});
//government command
app.command("/toothless-government", async ({ ack, body, client, respond}) => {
  await ack;

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple&category=24")
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];

    await client.chat.postMessage({
      channel: body.channel_id,
      text: question,
      blocks: [
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ\n${question}`}
        },
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ\n${question}`}
        },
        {
          type: "actions",
          elements: options.map((opt, i) => ({
            type: "button",
            text: { type: "plain_text", text: decode(opt).slice(0, 70) },
            value: decode(opt) + "|||" + correct + "|||" + question,
            action_id: `quiz_answer_${i}`
          }))
        }
      ]
    });
  } catch (err) {
    console.error("REAL ERROR:", err.data || err.stack || err)
  }
});
// general command
app.command("/toothless-general", async ({ ack, body, client, respond}) => {
  await ack;

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple&category=9")
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];

    await client.chat.postMessage({
      channel: body.channel_id,
      text: question,
      blocks: [
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ\n${question}`}
        },
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ\n${question}`}
        },
        {
          type: "actions",
          elements: options.map((opt, i) => ({
            type: "button",
            text: { type: "plain_text", text: decode(opt).slice(0, 70) },
            value: decode(opt) + "|||" + correct + "|||" + question,
            action_id: `quiz_answer_${i}`
          }))
        }
      ]
    });
  } catch (err) {
    console.error("REAL ERROR:", err.data || err.stack || err)
  }
});

//random command
app.command("/toothless-random", async ({ ack, body, client, respond}) => {
  await ack;

  try{
    const response = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple")
    const q = response.data.results[0];
    const question = decode(q.question);
    const correct = decode(q.correct_answer);
    const options = [...q.incorrect_answers, q.correct_answer];

    await client.chat.postMessage({
      channel: body.channel_id,
      text: question,
      blocks: [
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ\n${question}`}
        },
        {
          type: "section",
          text: { type: "mrkdwn", text: `QUIZ\n${question}`}
        },
        {
          type: "actions",
          elements: options.map((opt, i) => ({
            type: "button",
            text: { type: "plain_text", text: decode(opt).slice(0, 70) },
            value: decode(opt) + "|||" + correct + "|||" + question,
            action_id: `quiz_answer_${i}`
          }))
        }
      ]
    });
  } catch (err) {
    console.error("REAL ERROR:", err.data || err.stack || err)
  }
});
app.action(/quiz_answer_/, async ({ ack, body, client}) => {
  await ack();
  const parts = body.actions[0].value.split('|||');
  const picked = parts[0];
  const correct = parts[1];
  const question = parts[2];

  let text = "";
  if (picked === correct) {
    text = `✔ Correct! The answer is *${correct}*`;
  } else {
    text = `❌ Wrong! You picked *${picked}*. Correct answer is *${correct}*`;
  };

  await client.chat.update({
    channel: body.channel.id,
    ts: body.message.ts,
    text: text,
    blocks: [
      { type: "section", text: { type:"mrkdwn", text:`*QUIZ*\n${question}`} },
      { type: "section", text: {type:"mrkdwn",text: text}}
    ]
  });
});
(async () => {
  await app.start();
  console.log("bot is running!");
})();
