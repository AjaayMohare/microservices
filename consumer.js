const { Worker } = require("bullmq");

const sendEmail = () =>
    new Promise((res, rej) => setTimeout(() => res(), 5000));

const worker = new Worker("email-queue", async (job) => {
    console.log(`Message rec id: ${job.id}`);
    console.log("Processing message");
    console.log(`Sending email to ${job.data.email}`);

    await sendEmail();

    console.log("Email Sent");
}, {
    connection: {
        host: "127.0.0.1",
        port: 6379
    },
    concurrency: 1
});

console.log("Worker started...");