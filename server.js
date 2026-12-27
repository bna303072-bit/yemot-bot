
import express from "express";

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const TOKEN = process.env.YEMOT_TOKEN || "";

app.get("/health", (_req, res) => {
res.status(200).send("OK");
});

app.post("/yemot/song", (req, res) => {
const token = req.query.token || req.body.token || "";
if (TOKEN && token !== TOKEN) {
return res.status(401).type("text/plain").send("id_list_message=t-גישה נדחתה");
}

return res.type("text/plain").send("id_list_message=t-השרת מחובר ופועל");
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server running on", port));




