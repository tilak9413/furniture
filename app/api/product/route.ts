import { NextResponse } from 'next/server';
import { verifyToken } from '@/app/lib/auth';
import { connectDB } from '@/app/lib/MongoDB';
import Product from '@/app/models/Product';
import path from 'path';
import { writeFile } from 'fs/promises';
import mongoose from 'mongoose';

export async function GET(req: Request) {
  try {
    await connectDB();

    // Check for ID query param
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (id) {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return NextResponse.json({ message: 'Invalid ID format' }, { status: 400 });
      }
      const product = await Product.findById(id);
      if (!product) {
        return NextResponse.json({ message: 'Product not found' }, { status: 404 });
      }
      return NextResponse.json({
        message: 'Product fetched successfully',
        product
      }, { status: 200 });
    }

    // Default: List all products
    const products = await Product.find({}).sort({ createdAt: -1 });
    return NextResponse.json({
      message: 'Products fetched successfully',
      data: products
    }, { status: 200 });

  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}


export async function POST(req: Request) {
  try {
    await connectDB();
    const user = verifyToken(req);
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    const formData = await req.formData();
    const title = formData.get('title');
    const regularPrice = formData.get('regularPrice');
    const sku = formData.get('sku');
    const category = formData.get('category');
    const description = formData.get('description');
    const tags = formData.get('tags');
    const productType = formData.get('productType') || 'Simple Product';
    const discountPrice = formData.get('discountPrice');
    const stockQuantity = formData.get('stockQuantity');
    const manageStock = formData.get('manageStock');
    const file = formData.get('image') as File | null;
    if (!title || !regularPrice || !sku || !category || !file) {
      return NextResponse.json(
        { message: 'Missing required fields (Title, Price, SKU, Category, Image)' },
        { status: 400 }
      );
    }
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const filename = `${Date.now()}_${file.name.replaceAll(" ", "_")}`;
    const uploadDir = path.join(process.cwd(), "public/uploads", filename);

    await writeFile(uploadDir, buffer);

    const imageUrl = `/uploads/${filename}`;

    // 5. Create Product in MongoDB
    const newProduct = await Product.create({
      regularPrice: Number(regularPrice),
      discountPrice: discountPrice ? Number(discountPrice) : undefined,
      stockQuantity: stockQuantity ? Number(stockQuantity) : 0,
      title,
      manageStock: manageStock === 'true',
      sku,
      category,
      description,
      tags,
      productType,
      image: imageUrl,
      createdBy: (user as any).username
    });

    return NextResponse.json({
      message: 'Product created successfully',
      product: newProduct
    }, { status: 201 });

  } catch (error: any) {
    console.error('Create error:', error);
    if (error.code === 11000) {
      return NextResponse.json({ message: 'Product with this SKU already exists' }, { status: 400 });
    }
    return NextResponse.json({ message: 'Error processing request' }, { status: 500 });
  }
}