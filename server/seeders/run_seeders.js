import { loadClient } from "./load_client.js";
import { loadTransaction } from "./load_transaction.js";
import { loadInvoice } from "./load_invoice.js";

(async () => {
    try {
        console.log(`Starting seeders..`);

        await loadClient()
        await loadTransaction()
        await loadInvoice()

        console.log(`seeders loaded`)
    } catch (error){
        console.error(`fail loading seeders`, error.message)
    } finally {
        process.exit();
    }
})()