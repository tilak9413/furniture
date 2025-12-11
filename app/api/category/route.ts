import { NextResponse } from 'next/server';
import { connectDB } from '@/app/lib/MongoDB';
import Category from '@/app/models/Category';
import { verifyToken } from '@/app/lib/auth'; // Ensure this utility exists or create it
import { writeFile } from 'fs/promises';
import path from 'path';

// Helper to save file
async function saveFile(file: File): Promise<string> {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = `${Date.now()}_${file.name.replaceAll(" ", "_")}`;
    const uploadDir = path.join(process.cwd(), "public/uploads", filename);
    await writeFile(uploadDir, buffer);
    return `/uploads/${filename}`;
}

export async function GET(req: Request) {
    try {
        await connectDB();
        const categories = await Category.find({});
        return NextResponse.json({ categories }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: 'Error fetching categories', error: error.message }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        await connectDB();

        // 1. Auth Check
        const user = verifyToken(req);
        if (!user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        // 2. Count Check (Max 6)
        const count = await Category.countDocuments();
        if (count >= 6) {
            return NextResponse.json({ message: 'Maximum 6 categories allowed' }, { status: 400 });
        }

        const formData = await req.formData();
        const name = formData.get('name') as string;
        const file = formData.get('image') as File | null;

        if (!name || !file) {
            return NextResponse.json({ message: 'Name and Image are required' }, { status: 400 });
        }

        // 3. Save Image
        const imageUrl = await saveFile(file);

        // 4. Create Category
        const newCategory = new Category({
            name,
            image: imageUrl
        });

        await newCategory.save();

        return NextResponse.json({ message: 'Category created successfully', category: newCategory }, { status: 201 });

    } catch (error: any) {
        console.error('Create category error:', error);
        return NextResponse.json({ message: 'Error creating category', error: error.message }, { status: 500 });
    }
}
