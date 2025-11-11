import mongoose, { Schema, models } from "mongoose";

const todoSchema = new Schema({
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
});

const Todo = models.Todo || mongoose.model("Todo", todoSchema);
export default Todo;
