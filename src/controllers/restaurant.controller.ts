import { Request, Response } from "express"
import { T } from "../library/types/common";
import MemberService from "../modules/Member.service";
import { MemberInput, LoginInput } from "../library/types/member";
import { MemberType } from "../library/enums/member.enum";



const restaurantController: T = {};
const memberService = new MemberService();
restaurantController.getHome = (req: Request, res: Response) => {
    try {
        console.log("getHome")
        res.send("Home Page");
    } catch (err) {
        console.log("Error on connecting Home Page", err);
    }
};

restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        console.log("getLogin")
        res.send("Log in")
    } catch (err) {
        console.log("Error on connecting Log in", err)
    }
};

restaurantController.loginProcess = async (req: Request, res: Response) => {
    try {
        console.log("Login Process");
        console.log("body:", req.body);
        const input: LoginInput = req.body;
        const result = await memberService.loginProcess(input);
        // To Do: Session Authentication
        res.send(result);
    } catch (err) {
        console.log("Error on connecting Log in Process", err)
    }
};


restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        console.log("getSignup")
        res.send("Sign up")
    } catch (err) {
        console.log("Error on connceting Sign up", err)
    }
};

restaurantController.signupProcess = async (req: Request, res: Response) => {
    try {
        console.log("Sign up Process");
        console.log("body", req.body);

        const newMember: MemberInput = req.body;
        newMember.memberType = MemberType.RESTAURANT;
        const result = await memberService.signupProcess(newMember);
        // To Do: Session Authentication
        res.send(result);
    } catch (err) {
        console.log("Error on connecting Sign up Process", err)
        res.send(err)
    }
};

export default restaurantController