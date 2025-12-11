import { NextResponse } from 'next/server';
import { connectDB } from '@/app/lib/MongoDB';
import Category from '@/app/models/Category';
import { verifyToken } from '@/app/lib/auth';
import { writeFile } from 'fs/promises';
import path from 'path';
import mongoose from 'mongoose';

// Helper to save file
async function saveFile(file: File): Promise<string> {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = `${Date.now()}_${file.name.replaceAll(" ", "_")}`;
    const uploadDir = path.join(process.cwd(), "public/uploads", filename);
    await writeFile(uploadDir, buffer);
    return `/uploads/${filename}`;
}

export async function DELETE(req: Request, props: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();
        const user = verifyToken(req);
        if (!user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const params = await props.params;
        const { id } = params;

        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: 'Invalid ID' }, { status: 400 });
        }

        const deleted = await Category.findByIdAndDelete(id);
        if (!deleted) {
            return NextResponse.json({ message: 'Category not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Category deleted successfully' }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: 'Error deleting category', error: error.message }, { status: 500 });
    }
}

export async function PUT(req: Request, props: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();
        const user = verifyToken(req);
        if (!user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const params = await props.params;
        const { id } = params;

        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: 'Invalid ID' }, { status: 400 });
        }

        const formData = await req.formData();
        const name = formData.get('name') as string;
        const file = formData.get('image') as File | null;

        const category = await Category.findById(id);
        if (!category) {
            return NextResponse.json({ message: 'Category not found' }, { status: 404 });
        }

        if (name) category.name = name;
        if (file && file.size > 0) {
            const imageUrl = await saveFile(file);
            category.image = imageUrl;
        }

        await category.save();

        return NextResponse.json({ message: 'Category updated successfully', category }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: 'Error updating category', error: error.message }, { status: 500 });
    }
}
