export enum PositionGroupName {
  SHIFT_SUPERVISOR = "Meister",
  FOREMAN_BLOCK_Q = "SIM Q",
  FOREMAN_BLOCK_R = "SIM R",
  WORKER = "Arbeiter",
}

export interface PositionGroup {
  id: string;
  name: PositionGroupName;
}

export interface Position {
  id: string;
  name: string;
  group: PositionGroup;
}
