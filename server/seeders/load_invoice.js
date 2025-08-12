import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import {pool} from '../connection_db.js';


export async function loadInvoice() {
    const filePath = path.resolve('server/data/invoice.csv');
    const datas = [];
    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (row)=> {
                datas.push([
                    row.invoice_number,
                    row.invoice_date,
                    row.invoiced_amount,
                    row.paid_amount,
                    row.platform_used
                ]);
            })
            .on('end', async() => {
                try{
                    const sql = 'INSERT INTO invoices (invoice_number, invoice_date, invoiced_amount, paid_amount, platform_used) VALUES ?';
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