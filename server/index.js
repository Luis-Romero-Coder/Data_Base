import express from 'express'

const app = express()

app.use(express.json())

app.get("/", async (req, res) => {
    res.send("Hi")
})
//get
app.get("/client", async (req,res )=> {
    try {
        
    } catch (error) {
        console.log(`error:` ,error.message)
    }
})
//post
//put
//delete



app.listen(3000, ()=>{
    console.log("server started http://localhost:3000 ")
})