import express from "express";
import foldersRouter from '#api/foldersApi';
import filesRouter from "#api/filesApi";
const app = express();
export default app;

app.use(express.json());

app.use("/folders", foldersRouter);
app.use('/files', filesRouter);

app.use((error, request, response, next) => {
    response.status(500).send('Sorry! Something went wrong.');
});