import { MemberType } from "../library/enums/member.enum";
import Errors, { HttpCode, Message } from "../library/Errors";
import { MemberInput, Member } from "../library/types/member";
import MemberModel from "../schema/Member.model";

class MemberService {
    private readonly memberModel;
    constructor() {
        this.memberModel = MemberModel;
    }
    public async signupProcess(input: MemberInput): Promise<Member> {
        const exist = await this.memberModel
            .findOne({ memberType: MemberType.RESTAURANT })
            .exec();
        console.log("exists", exist);
        if (exist) throw new Errors(HttpCode.CREATED, Message.CREATE_FAILED);

        try {
            const result = await this.memberModel.create(input);
            result.memberPassword = "";
            return result;
        } catch (err) {
            throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
        }
    }
}
export default MemberService