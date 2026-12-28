import mongoose, { Schema } from "mongoose";
import { MemberStatus, MemberType } from "../library/enums/member.enum";

const memberSchema = new Schema(
    {
        memberType: {
            type: String,
            enum: MemberType,
            default: MemberType.USER
        },

        memberStatus: {
            type: String,
            enum: MemberStatus,
            default: MemberStatus.ACTIVE
        },

        memberUsername: {
            type: String,
            index: { unique: true, sparse: true },
            required: true,
        },

        memberPhone: {
            type: String,
            index: { unique: true, sparse: true },
            requred: true,
        },

        memberPassword: {
            type: String,
            select: false,
            requred: true,
        },

        memberImage: {
            type: String,
            requred: true
        },

        memberDesc: {
            type: String,
        },

        memberAddress: {
            type: String,
        },

        memberPoints: {
            type: Number,
            default: 0,
        }
    },
    { timestamps: true }
);

export default mongoose.model("Member", memberSchema)