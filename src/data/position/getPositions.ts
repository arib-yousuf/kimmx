import { bffClientFetch } from "../bff/bffClientFetch";
import type { Position } from "./model/position";

export const getPositions = async (): Promise<Position[]> => {
  return bffClientFetch<Position[]>("/api/proxy/positions");
};
