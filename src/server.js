import app from "./app.js";
import "./database/index.js";

const PORT = process.env.SERVER_PORT;

app.listen(PORT, () => {
  console.log(`SERVER IS RUNNING IN PORT: ${PORT}`);
});
