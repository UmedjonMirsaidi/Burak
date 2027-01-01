import { Request, Response } from "express"
import { T } from "../library/types/common";
import { MemberInput, LoginInput, Member } from "../library/types/member";
import MemberService from "../modules/Member.service";
import { MemberType } from "../library/enums/member.enum";
import Errors from "../library/Errors";


// REACT
const memberController: T = {};
const memberService = new MemberService();

memberController.signup = async (req: Request, res: Response) => {
    try {
        console.log("Sign up");
        const input: MemberInput = req.body,
            result: Member = await memberService.signup(input);
        // To Do: Token Authentication

        res.json({ result });
    } catch (err) {
        console.log("Error on connecting Sign up", err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.code).json(Errors.standard)
    }
};

memberController.login = async (req: Request, res: Response) => {
    try {
        console.log("Log in");
        const input: LoginInput = req.body,
            result: Member = await memberService.login(input);
        // To Do: Tokens Authentication

        res.json({ result });
    } catch (err) {
        console.log("Error on connecting Log in", err);
        res.json({ err })
    }
};





export default memberController