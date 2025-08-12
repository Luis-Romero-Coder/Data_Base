import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import {pool} from '../connection_db.js';


export async function loadTransaction() {
    const filePath = path.resolve('server/data/transaction.csv');
    const datas = [];
    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (row)=> {
                datas.push([
                    row.id_transaction,
                    row.date_and_time_transaction,
                    row.transaction_amount,
                    row.transaction_state,
                    row.transaction_type
                ]);
            })
            .on('end', async() => {
                try{
                    const sql = 'INSERT INTO Transaction (id_transaction, date_and_time_transaction, transaction_amount, transaction_state, transaction_type) VALUES ?';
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