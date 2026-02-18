import { create } from "zustand";

interface IProfile {
  id: number;
  username: string;
  image: string;
  description: string;
  userId: number;
}

export const useUserStore = create((set: any) => ({
  userId: 0,
  profile: undefined as IProfile | undefined,
  setUserId: (id: number) => set(() => ({ userId: id })),
  setProfile: (profile: any) => set(() => ({ profile: profile })),
}));
