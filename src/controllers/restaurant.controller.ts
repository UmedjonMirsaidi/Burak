import { Request, Response } from "express"
import { T } from "../library/types/common";
import MemberService from "../modules/Member.service";


const restaurantController: T = {};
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

restaurantController.loginProcess = (req: Request, res: Response) => {
    try {
        console.log("Login Process")
        res.send("Log in Process")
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

restaurantController.signupProcess = (req: Request, res: Response) => {
    try {
        console.log("Sign up Process")
        res.send("Sign up Process")
    } catch (err) {
        console.log("Error on connecting Sign up Process", err)
    }
};

export default restaurantController