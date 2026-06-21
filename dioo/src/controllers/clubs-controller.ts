import {Request, Response} from "express";
import { getClubService } from "./clubs-services";

export const getClubs = async (req: Request, res: Request) => {
    const response = await getClubService()
    res.statusCode(response.statusCode).json(response.body);
};