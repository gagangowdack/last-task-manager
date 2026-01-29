import { getAlltasks } from "../models/tasks.model.js";

export const getTasks = async (req, res) => {
    const results = await getAlltasks()
    res.json(results);
    console.log(results)
  };

