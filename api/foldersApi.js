import express from "express";
const foldersRouter = express.Router();
import {
    createFolder,
    getFolders,
    getFoldersById,
    getFoldersByIdIncludingFiles,
} from "#db/queries/folders";

foldersRouter.get('/', async (req, res) => {
    const folders = await getFolders();
    res.send( folders );
});

