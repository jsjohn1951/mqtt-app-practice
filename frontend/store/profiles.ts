import { create } from "zustand";

export interface IProfile {
  id: number;
  username: string;
  image: string;
  description: string;
  userId: number;
}

export const useProfilesStore = create((set: any) => ({
  profiles: undefined as IProfile[] | undefined,
  selected: undefined as IProfile | undefined,
  setProfiles: (profiles: IProfile[]) => set(() => ({ profiles: profiles })),
  setSelected: (profiles: IProfile) => set({ selected: { ...profiles } })
}));
