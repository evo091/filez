import express from 'express';
const filesRouter = express.Router();
import { getFilesInlcudingFolderName } from '#db/queries/files';

filesRouter.get('/', async (req, res) => {
    const files = await getFilesInlcudingFolderName();
    res.send( files );
});

export default filesRouter;