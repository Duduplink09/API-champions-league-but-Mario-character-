import express from "express";

const app = createApp();
const port = process.env.PORT;

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});
