const express = require('express');
const app = express();

const port = process.env.PORT || 3000;
app.use(express.static("Frontend"));

app.listen(port, function(){
    console.log("My Server is running on: http://localhost:" +port)
})