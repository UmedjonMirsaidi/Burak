import { MemberType, MemberStatus } from "../enums/member.enum";
import { ObjectId } from "mongoose"

export interface Member {
    _id: ObjectId;
    memberType?: MemberType;
    memberStatus?: MemberStatus;
    memberUsername: string;
    memberPhone: string;
    memberPassword: string;
    memberImage?: string;
    memberDesc?: string;
    memberAddress?: string;
    memberPoints: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface MemberInput {
    memberType?: MemberType;
    memberStatus?: MemberStatus;
    memberUsername: string;
    memberPhone: string;
    memberPassword: string;
    memberImage?: string;
    memberDesc?: string;
    memberAddress?: string;
    memberPoints?: number;
}
export interface LoginInput {
    memberUsername: string;
    memberPassword: string;
}