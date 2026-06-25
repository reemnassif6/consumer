const amqp = require("amqplib");

connect();

async function connect() {
  try {
    const connection = await amqp.connect("amqp://localhost:5672");
    const channel = await connection.createChannel(); 
    await channel.assertQueue("jobs",{durable:true});
    for(let i =1;i<=10;i++){
        const msg = {number: i};
        channel.sendToQueue("jobs", Buffer.from(JSON.stringify(msg.number)),{persistent:true});

      console.log(`Job sent successfully ${i}`);
    }
    setTimeout(()=>connection.close(),500);
  } catch (error) {
    console.error("Error occurred:", error.message);
  }
}