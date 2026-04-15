import express, { Router } from "express";
const foldersRouter = express.Router();
import { createFile } from "#db/queries/files";
import {
    getFolders,
    getFoldersByIdIncludingFiles,
} from "#db/queries/folders";


foldersRouter.get('/', async (req, res) => {
    const folders = await getFolders();
    res.send( folders );
});

foldersRouter.param('id', async (req, res, next, id) => {
    const folder = await getFoldersByIdIncludingFiles(id);
    if(!folder) {
        return res.status(404).send('Folder with that ID does not exist.');
    }

    req.folder = folder;
    next();
});

foldersRouter.get('/:id', (req, res) => {
    res.send(req.folder);
});

foldersRouter.post('/:id/files', async (req, res) => {
    if (!req.body) {
        return res.status(400).send('Request must have a body.');
    }

    const { name, size } = req.body;


    if (!name || !size ) {
        return res.status(400).send('Missing required field for request.');
    }

    const newFile = await createFile( name, size, req.folder.id );

    res.status(201).send(newFile);
});

export default foldersRouter;