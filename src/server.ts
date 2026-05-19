import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { connectDb, pool } from "./config/database";

const app: Application = express();
const port: number = 3000;

app.use(express.json());

connectDb();

const initDb = async () => {
  try {
    await pool.query(
      `CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(25) NOT NULL,
            email VARCHAR(25) UNIQUE NOT NULL,
            age INT NOT NULL,
            password VARCHAR(25) NOT NULL,
            is_active BOOLEAN DEFAULT TRUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

        )`,
    );
    console.log("Table created");
  } catch (error) {
    console.log(error);
  }
};

initDb();

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.post("/users", async (req: Request, res: Response) => {
  try {
    const { name, email, age, password } = req.body;

    const result = await pool.query(
      `INSERT INTO users (name, email, age, password)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, email, age, password],
    );

    res.status(201).json({
      message: "User created successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
      error: error,
    });
  }
});

app.get("/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM users");
    res.status(200).json({
      message: "Users fetched successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
});

app.get("/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    res.status(200).json({
      message: "User fetched successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`);
});
