import { Router } from "express";
import { ParserController } from "./parser.controller";

const parserRoutes = Router();

const parserController =
    new ParserController();

parserRoutes.post(
    "/",
    (req, res) => {
        return parserController.parse(
            req,
            res,
        );
    },
);

export { parserRoutes };