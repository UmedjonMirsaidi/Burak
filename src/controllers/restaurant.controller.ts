import { Request, Response } from "express"
import { T } from "../libs/types/common";

const restaurantController: T = {};
restaurantController.getHome = (req: Request, res: Response) => {
    try {
        res.send("Home Page");
    } catch (err) {
        console.log("Error on connecting Home Page", err);
    }
};

restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        res.send("Log in")
    } catch (err) {
        console.log("Error on connecting Log in", err)
    }
};

restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        res.send("Sign up")
    } catch (err) {
        console.log("Error on connceting Sign up", err)
    }
};

export default restaurantController