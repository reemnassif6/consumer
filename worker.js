const amqp = require("amqplib");
const workerName = process.argv[2]||"Worker-1";
connect();

async function connect(){
    try{
        const connection = await amqp.connect("amqp://localhost:5672");
        const channel = await connection.createChannel();
        await channel.assertQueue("jobs",{durable:true});
        channel.prefetch(1);
        console.log(`[${workerName}] started-waiting jobs...`);
        channel.consume("jobs",async(msg)=>{
            if(msg!=null){
                const number = JSON.parse(msg.content.toString());
                console.log(`[${workerName}] Received job: ${number}`);
        
        await sleep(2000);
        console.log(`[${workerName}] Done processing job: ${number}`);
        channel.ack(msg);
    }
});
process.on("SIGINT",async()=>{
    console.log(`\n [${workerName}] Shutting down...`);
    await channel.close();
    await connection.close();
    process.exit(0);
});
}
catch(e){
    console.error(`[${workerName}] Error;`, e.message);
    process.exit(1);
}
}
function sleep(ms){
    return new Promise((resolve)=>setTimeout(resolve,ms));
}
