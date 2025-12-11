import { NextResponse } from 'next/server';
import { connectDB } from '@/app/lib/MongoDB';
import Lead from '@/app/models/Lead';
import { verifyToken } from '@/app/lib/auth';

export async function GET(req: Request) {
    try {
        // Auth Check
        const user = verifyToken(req);
        if (!user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const leads = await Lead.find({}).sort({ createdAt: -1 });
        return NextResponse.json({ leads }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: 'Error fetching leads', error: error.message }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        await connectDB();
        const body = await req.json();
        const { mobileNumber } = body;

        if (!mobileNumber) {
            return NextResponse.json({ message: 'Mobile number is required' }, { status: 400 });
        }

        const newLead = new Lead({ mobileNumber });
        await newLead.save();

        return NextResponse.json({ message: 'Lead saved successfully', lead: newLead }, { status: 201 });

    } catch (error: any) {
        return NextResponse.json({ message: 'Error saving lead', error: error.message }, { status: 500 });
    }
}
