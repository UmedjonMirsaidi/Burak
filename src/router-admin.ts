import express from "express"
const routerAdmin = express.Router();
import restaurantController from "./controllers/restaurant.controller";

routerAdmin.get("/", restaurantController.getHome);

routerAdmin
    .get("/login", restaurantController.getLogin)
    .post("/login", restaurantController.loginProcess);

routerAdmin
    .get("/signup", restaurantController.getSignup)
    .post("/signup", restaurantController.signupProcess)

export default routerAdmin;

