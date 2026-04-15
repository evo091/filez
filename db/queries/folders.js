import db from "#db/client";

export async function createFolder({ name }) {
    const sql = `
    INSERT INTO folders (name)
    VALUES ($1)
    RETURNING *
    `;
    const { rows: folders } = await db.query(sql, [name]);
    return folders[0];
};

export async function getFolders() {
    const sql = `
    SELECT *
    FROM folders
    `;
    const { rows: folders } = await db.query(sql);
    return folders;
};

export async function getFoldersById(id) {
    const sql = `
    SELECT *
    FROM folders
    WHERE id = $1
    `;
    const { rows: folders } = await db.query(sql, [id]);
    return [folders];
};

export async function getFoldersByIdIncludingFiles(id) {
    const sql = `
    SELECT
        *,
        (
            SELECT json_agg(files)
            FROM files
            WHERE files.folder_id = folders.id
        ) AS files
    FROM folders
    WHERE id = $1
    `;
    const { rows: [folder] } = await db.query(sql, [id]);
    return folder;
}