import express from "express";
import "dotenv/config";
import cors from "cors";


const app = express();
const PORT = 8082;

app.use(cors());
app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


app.post("/test",async (req, res) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
            model: "openai/gpt-oss-20b",
            messages: [{
                role: "user",
             content: req.body.message
            }]

        })
    };

    try{
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", options);
        const data = await response.json();
        console.log(data.choices[0].message.content);
        res.send(data);
 }catch (error) {
        console.error("Error:", error);
    }
});