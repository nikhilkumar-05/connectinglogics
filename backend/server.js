import express from 'express';
const app=express();

// app.get('/',(req,res)=>{
//     res.send("server is ready");
// });

const port= process.env.PORT||3000;
app.get('/api/jokes', (req, res) => {
    //use json formatter website to see the data and beautify it (select tree view)
    const jokes = [
        { id: 1, title: "Atoms", content: "Why don't scientists trust atoms? Because they make up everything." },
        { id: 2, title: "Scarecrow", content: "Why did the scarecrow win an award? Because he was outstanding in his field." },
        { id: 3, title: "Programmers", content: "Why don't programmers like nature? It has too many bugs." },
        { id: 4, title: "Space Party", content: "How do you organize a space party? You planet." },
        { id: 5, title: "Math Book", content: "Why did the math book look sad? It had too many problems." }
    ];
    res.send(jokes);

});
app.get

app.listen(port,()=>{
    console.log(`Server at http://localhost:${port}`);
});