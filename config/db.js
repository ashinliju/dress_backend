const mongoose = require('mongoose')

mongoose.connect(process.env.connectionString)

.then(()=>{
    console.log('mongoose is connected to db server');
    
})
.catch(err=>{
    console.log('mongoose connected',err);
    
})