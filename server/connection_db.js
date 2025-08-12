import mysql from "mysql2/promise"

export const pool = mysql.createPool({
    host:"127.0.0.1",
    database:"pd_luis_romero_macondo",
    port:"3306",
    user:"coder",
    password:"123456",
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0
})

async function tryConnection(){
    try{
        const connection = await pool.getConnection();
        console.log('succes connection');
        connection.release();
    } catch (error){
        console.error('fail connection:', error.message);
    }
}
