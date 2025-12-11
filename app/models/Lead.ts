import mongoose, { Schema, Document } from 'mongoose';

export interface ILead extends Document {
    mobileNumber: string;
    createdAt: Date;
}

const LeadSchema: Schema = new Schema(
    {
        mobileNumber: { type: String, required: true },
    },
    {
        timestamps: true
    }
);

const Lead = mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);

export default Lead;
