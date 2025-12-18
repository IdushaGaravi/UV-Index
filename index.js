import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index.ejs", {uv_index: null})
})

app.post("/", async(req, res) => {
    const lat = req.body.lat;
    const lng = req.body.lng;

    try {
        const response = await axios.get(`https://api.openuv.io/api/v1/uv?lat=${lat}&lng=${lng}`,
        {
            headers: {"x-access-token": "openuv-1t6vrmiyl3uyk-io"}
        });

        const uv_result = response.data.result;
        res.render("index.ejs", { 
            uv_index: uv_result.uv,
        });
    } catch (error) {
        console.error(error.response.data);
        res.status(500);
    }
});

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});