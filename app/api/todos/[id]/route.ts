import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Todo from "@/models/Todo";

export async function PUT(request: Request, context: { params: Promise<{ id: string,title: string }> }) {
    await connectDB();
    const { id } =  await context.params;
    const data = await request.json();
    const updated = await Todo.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!updated) {
        return NextResponse.json({ error: "Todo not founds" }, { status: 404 });
    }
    return NextResponse.json(updated);
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
    await connectDB();
    const { id } = await context.params;
    await Todo.findByIdAndDelete(id);
    return NextResponse.json({ message: "Deleted successfully" });
}
