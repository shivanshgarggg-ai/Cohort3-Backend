const express = require("express");
 const app = express()
 app.use(express.json()) //Middleware for accepting json data 
 
 let port = 3000;

 let users = []

// Create 
app.post("/create" , (req,res) => {
    let body =req.body

    users.push(body)
    
    res.send("users saved successfully");
});
        // Get - Read

    app.get("/" ,(req , res) => {
        res.send(users);
    });

    //Update - Put
    app.put("/update/:id" , (req, res ) => {
        let { id } = req.params;
        let { name } = req.body;

        let updatedUser = users.map((val) => 
        val.id ===id ? {...val , name } : val
        )
        res.send(updatedUser)
    })

        // Delete - Delete

    app.delete("/delete/:id" , (req , res) =>{
        let { id } = req.params;
        let userData = users.filter((val) => val.id !== id)
        console.log(userData);
        users = userData;
        res.send(userData)        
    } )

    app.listen(port ,  () => {
        console.log(`server is running in the ${port}`);
        
    });