import {create} from "zustand";
import {persist} from "zustand/middleware";


interface ShiftPlanStoreState {
    // UI state
    search: string;
    setSearch: (s: string) => void;
}

export const useShiftPlanStore = create<ShiftPlanStoreState>()(
    persist(
        (set, get) => ({
            // UI state
            search: "",
            setSearch: (s) => set({search: s}),
        }),
        {
            name: "employeeAssignmentChanges",
        },
    ),
);
