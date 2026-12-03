import app from "./app.js";
import initDB from "./config/db.js";
import config from "./config/index.js";

const port = config?.PORT;

const startServer = async() => {
     try{
          await initDB();

          app.listen(port, () => {
               console.log(`Server is running on port ${port}`);
          });
     }catch(err) {
          console.error("Server startup failed:", err);
          process.exit(1);
     }
}

startServer();
