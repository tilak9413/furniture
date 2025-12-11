import { NextResponse } from 'next/server';
import { connectDB } from '@/app/lib/MongoDB';
import mongoose from 'mongoose';
import { verifyToken } from '@/app/lib/auth';
import path from 'path';
import { writeFile, unlink } from 'fs/promises';
import Product from '@/app/models/Product';

export const dynamic = 'force-dynamic';

export async function GET(req: Request, props: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();
        const params = await props.params;
        const { id } = params;

        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: 'Invalid ID' }, { status: 400 });
        }

        const product = await Product.findById(id);

        if (!product) {
            return NextResponse.json({ message: 'Product not found' }, { status: 404 });
        }

        return NextResponse.json({
            message: 'Product fetched successfully',
            product: product
        }, { status: 200 });

    } catch (error: any) {
        console.error('Fetch error:', error);
        return NextResponse.json({ message: 'Error', error: error.message }, { status: 500 });
    }
}

export async function PUT(req: Request, props: { params: Promise<{ id: string }> }) {
    try {
        await connectDB();

        // 1. Auth Check
        const user = verifyToken(req);
        if (!user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const params = await props.params;
        const { id } = params;

        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: 'Invalid ID' }, { status: 400 });
        }

        // 2. Parse Data
        const formData = await req.formData();
        const title = formData.get('title');
        const regularPrice = formData.get('regularPrice');
        const sku = formData.get('sku');
        const category = formData.get('category');
        const description = formData.get('description');
        const tags = formData.get('tags');
        const productType = formData.get('productType');
        const discountPrice = formData.get('discountPrice');
        const stockQuantity = formData.get('stockQuantity');
        const manageStock = formData.get('manageStock');
        const file = formData.get('image') as File | null;

        // 3. Find Existing Product
        const existingProduct = await Product.findById(id);
        if (!existingProduct) {
            return NextResponse.json({ message: 'Product not found' }, { status: 404 });
        }

        // 4. Handle Image Upload (If new file provided)
        let imageUrl = existingProduct.image;
        if (file && file.size > 0) {
            const bytes = await file.arrayBuffer();
            const buffer = Buffer.from(bytes);
            const filename = `${Date.now()}_${file.name.replaceAll(" ", "_")}`;
            const uploadDir = path.join(process.cwd(), "public/uploads", filename);
            await writeFile(uploadDir, buffer);
            imageUrl = `/uploads/${filename}`;
        }

        // 5. Update Fields
        existingProduct.title = title || existingProduct.title;
        existingProduct.regularPrice = regularPrice ? Number(regularPrice) : existingProduct.regularPrice;
        existingProduct.sku = sku || existingProduct.sku;
        existingProduct.category = category || existingProduct.category;
        existingProduct.description = description || existingProduct.description;
        existingProduct.tags = tags || existingProduct.tags;
        existingProduct.productType = productType || existingProduct.productType;
        existingProduct.discountPrice = discountPrice ? Number(discountPrice) : existingProduct.discountPrice;
        existingProduct.stockQuantity = stockQuantity ? Number(stockQuantity) : existingProduct.stockQuantity;
        if (manageStock !== null) existingProduct.manageStock = manageStock === 'true';
        existingProduct.image = imageUrl;

        await existingProduct.save();

        return NextResponse.json({
            message: 'Product updated successfully',
            product: existingProduct
        }, { status: 200 });

    } catch (error: any) {
        console.error('Update error:', error);
        return NextResponse.json({ message: 'Error updating product', error: error.message }, { status: 500 });
    }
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

        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return NextResponse.json({ message: 'Product not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Product deleted successfully' }, { status: 200 });

    } catch (error: any) {
        console.error('Delete error:', error);
        return NextResponse.json({ message: 'Error deleting product', error: error.message }, { status: 500 });
    }
}
