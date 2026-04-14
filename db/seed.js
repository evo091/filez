import db from "#db/client";
import 'dotenv/config';


await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  
}
