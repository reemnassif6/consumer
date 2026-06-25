const amqp = require("amqplib");

connect();

async function connect() {
  try {
    const connection = await amqp.connect("amqp://localhost:5672");
    const channel = await connection.createChannel();
    await channel.assertQueue("jobs");

    channel.prefetch(1);
    console.log("Waiting for jobs...");

    channel.consume("jobs", (msg) => {
      if (msg !== null) {
        const number = JSON.parse(msg.content.toString());
        console.log(`Received job number: ${number}`);
        channel.ack(msg);
      }
    });

  } catch (error) {
    console.error("Error occurred:", error);
  }
}