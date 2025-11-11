import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Todo from "@/models/Todo";

export async function GET(request: Request) {
    await connectDB();
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "2");
    const todos = await Todo.find()
        .skip((page - 1) * limit)
        .limit(limit);

    const totalCount = await Todo.countDocuments();


    return NextResponse.json({
        todos,
        totalCount,
        page,
        totalPages: Math.ceil(totalCount / limit),
    });
}

export async function POST(request: Request) {
    await connectDB();
    const { title } = await request.json();
    const newTodo = await Todo.create({ title });
    return NextResponse.json(newTodo);
}
