import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import {pool} from '../connection_db.js';


export async function loadClient() {
    const filePath = path.resolve('server/data/client.csv');
    const datas = [];
    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (row)=> {
                datas.push([
                    row.identification_number,
                    row.client_name.trim(),
                    row.address,
                    row.phone_number,
                    row.email
                ]);
            })
            .on('end', async() => {
                try{
                    const sql = 'INSERT INTO client (identification_number, client_name, address, phone_number, email) VALUES ?';
                    const [result] = await pool.query(sql, [datas]);

                    console.log(`${result.affectedRows} inserted.`);
                    resolve();
                } catch (error){
                    console.error(`fail inserting:`, error.message)
                }
            })
            .on('error',(err) => {
                console.error('fail reading CSV file', err.message)
                reject(err);
            });
    });
}