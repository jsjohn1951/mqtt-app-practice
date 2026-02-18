"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenu,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";
import { authHandler } from "@/lib/auth-handler";
import Image from "next/image";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { ProfileDialog } from "./profile-dialog";
import { useProfiles } from "@/hooks/use-profiles";
import { IProfile, useProfilesStore } from "@/store/profiles";
import { useUserStore } from "@/store/user";

export function AppSidebar() {
//   useProfiles();
  const profiles = useProfilesStore((state: any) => state.profiles);
  const setSelected = useProfilesStore((state: any) => state.setSelected);
  const userId = useUserStore((state: any) => state.userId);

  const items: IProfile[] = profiles || [];
  return (
    <Sidebar>
      <SidebarHeader>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400 p-2">
          Built with{" "}
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
        </p>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <ProfileDialog />
                {/* <SidebarMenuButton onClick={() => {}} asChild>
                  <Button variant="outline">Profile</Button>
                </SidebarMenuButton> */}
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Users</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item, index) => (
                <SidebarMenuItem key={index}>
                  {item.userId != userId && (
                    <SidebarMenuButton onClick={() => setSelected(item)} asChild>
                      <Button
                        className="flex flex-row justify-between h-10 p-5"
                        variant="outline"
                      >
                        <Avatar>
                          <AvatarImage src={item?.image} />
                          <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <p>{item?.username}</p>
                      </Button>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup />
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={authHandler().handleLogout} asChild>
              <Button variant="outline">Logout</Button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
