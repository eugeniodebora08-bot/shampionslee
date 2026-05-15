import { ClubModel } from "../models/club-model";
import fs from "fs/promises";

export const findAllClubs = async (): Promise<ClubModel[]> => {
  try {
    const data = await fs.readFile(
      "./src/data/clubs.json",
      "utf-8"
    );

    const clubs: ClubModel[] = JSON.parse(data);

    return clubs;
  } catch (error) {
    console.error("Erro ao ler o arquivo clubs.json", error);

    return [];
  }
};