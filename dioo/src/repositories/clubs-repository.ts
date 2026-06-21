import { ClubeModel } from "../models/club-model";
import fs from "fs/promises";

const database = [
        {
            id: 1,
            name: "Mario's mario",
        }
    ]
export const findAllClubs = async (): Promise<PlayerModel[]> => {
    const data = await fs.readFile("../data/clubs.json", "utf-8")
    const clubs: ClubeModel[] = JSON.parse(data)
    
    return clubs;
}