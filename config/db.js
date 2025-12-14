import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "127.0.0.1",
  user: "root",     
  password: "",           
  database: "gramam",      
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
    decimalNumbers: true,
}); 

try {
  const conn = await pool.getConnection();
  console.log("✅ MySQL connected successfully (config/db.js)");
  conn.release();
} catch (err) {
  console.error("❌ MySQL connection failed:", err.message);
}

export default pool;
