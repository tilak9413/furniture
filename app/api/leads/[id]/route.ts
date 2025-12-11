import { NextResponse } from 'next/server';
import { connectDB } from '@/app/lib/MongoDB';
import Lead from '@/app/models/Lead';
import { verifyToken } from '@/app/lib/auth';
import mongoose from 'mongoose';

export async function DELETE(req: Request, props: { params: Promise<{ id: string }> }) {
    try {
        const user = verifyToken(req);
        if (!user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const params = await props.params;
        const { id } = params;

        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: 'Invalid ID' }, { status: 400 });
        }

        const deleted = await Lead.findByIdAndDelete(id);
        if (!deleted) {
            return NextResponse.json({ message: 'Lead not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Lead deleted successfully' }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: 'Error deleting lead', error: error.message }, { status: 500 });
    }
}
