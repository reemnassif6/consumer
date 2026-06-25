const amqp = require("amqplib");
const msg = {number:process.argv[2]};
connect();
async function connect(){
    try{
        const connection = await amqp.connect("amqp://localhost:5672");
        const channel = await conection.createChannel();
        const result = await channel.assertQueue("jobs");
        channel.sendToQueue("jobs",Buffer.from(JSON.stringify(msg.number)));
        console.log(`Job sent successfully ${msg.number}`);
    } catch (error) {
        console.error('Error occurred:', error);
    }
}