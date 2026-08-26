const { Queue } = require("bullmq");

const notificationQueue = new Queue("email-queue", {
    connection: {
        host: "localhost",
        port: 6379
    }
});

async function init() {
    const job = await notificationQueue.add("email", {
        email: "user@gmail.com",
        subject: "Hello",
        body: "Welcome to our service"
    });

    console.log("Job added:", job.id);
}

init();