import express from "express";
import cors from "cors";
import carsRoutes from "./routes/carsRoutes.js";

const PORT = 3000;
const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

app.use("/cars", carsRoutes);

app.get("/cars", (req, res) => {
    const cars = db.getCars();
    res.json(users);
})

app.get("/cars/:id", (req, res) => {
    const car = db.getCarById(+req.params.id)
    if (!car){
        return res.status(404).json({ message: "Car not found"})
    }
    res.json(car);
})

app.post("/cars", (req, res) => {
	const { brand, model } = req.body;
	if ( !brand || !model ) {
		return res.status(400).json({ message: "Missing some data" });
	}
	const saved = db.saveCar(brand, model);
	const car = db.getCarById(saved.lastInsertRowid);
	res.status(201).json(user);
});

app.listen(PORT, () => {
  console.log(`Server runs on port ${PORT}`);
});