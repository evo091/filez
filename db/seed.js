import db from "#db/client";
import 'dotenv/config';
import { createFolder } from "./queries/folders";
import { createFile } from "./queries/files";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  await createFolder({name: 'Documents'});
  await createFolder({name: 'Downloads'});
  await createFolder({name: 'Pictures'});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
  await createFile({name: '', size: '', folder_id: ''});
}
