import db from "#db/client";
import { createFolder } from "#db/queries/folders";
import { createFile } from "#db/queries/files";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  await createFolder({name: 'Documents'});
  await createFolder({name: 'Downloads'});
  await createFolder({name: 'Pictures'});
  await createFile({name: 'resume.pdf', size: '50', folder_id: '1'});
  await createFile({name: 'coverletter.pdf', size: '49', folder_id: '1'});
  await createFile({name: 'grocerylist.docx', size: '25', folder_id: '1'});
  await createFile({name: 'wishlist.docx', size: '36', folder_id: '1'});
  await createFile({name: 'catnames.docx', size: '72', folder_id: '1'});
  await createFile({name: 'steam.zip', size: '10', folder_id: '2'});
  await createFile({name: 'vscode.zip', size: '12', folder_id: '2'});
  await createFile({name: 'slippi.zip', size: '6', folder_id: '2'});
  await createFile({name: 'spotify.zip', size: '6', folder_id: '2'});
  await createFile({name: 'vlc.zip', size: '8', folder_id: '2'});
  await createFile({name: 'cricket.jpg', size: '20', folder_id: '3'});
  await createFile({name: 'caboose.jpg', size: '18', folder_id: '3'});
  await createFile({name: 'bear.jpg', size: '22', folder_id: '3'});
  await createFile({name: 'melee_screenshot.jpg', size: '25', folder_id: '3'});
  await createFile({name: 'logo.png', size: '15', folder_id: '3'});
}
