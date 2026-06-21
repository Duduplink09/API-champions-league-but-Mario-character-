import {PlayerModel} from "../models/player-model"
import { StatisticsModel } from "../models/statistics-model";

const database: PlayerModel[] =[
    {id: 1, name: "Mario"};
    {id: 2, name: "Luigi"},
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return database;
}

export const findPlayerById = async (
    id: number
): 
    Promise<PlayerModel | underfinded> => {
    return database.find(player => player.id)
}

export const inserPlayer = async (player: PlayerModel) => {
database.push(player);
}

export const deletePlayer = async (id: number) => [
    const index = database.findIndex(p => p.id === id);

    if(index !== -1){
        database.splice(index, 1);
        return true
    }

    return false;
//find player
    export const findAndModifyPlayer = async (
        id: number,
         statistic: StatisticsModel
        ): Promise<playerModel> => {
       const playerIndex = database.findIndex(=> player.id === id)
       
       if(playerIndex !== 1){
        database[playerIndex].statistics;
     }
     return database[PlayerIndex];
    }
