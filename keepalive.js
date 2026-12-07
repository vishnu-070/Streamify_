const { MongoClient } = require("mongodb");

(async () => {
  const client = new MongoClient(process.env.MONGODB_URI);
  try {
    await client.connect();
    const db = client.db(); // uses the database name in your URI
    await db.command({ ping: 1 });
    await db.listCollections().toArray(); // a small real read
    console.log("MongoDB keepalive OK", new Date().toISOString());
  } catch (err) {
    console.error("Keepalive failed:", err.message);
    process.exit(1);
  } finally {
    await client.close();
  }
})();