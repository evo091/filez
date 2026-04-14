import express from "express";
import { use } from "react";
const app = express();
export default app;

app.use(express.json());

app.use("/files", filesRouter);
app.use("/folders", foldersRouter);

app/use((error, request, response, next) => {
    response.status(500).send('Sorry! Something went wrong.');
});