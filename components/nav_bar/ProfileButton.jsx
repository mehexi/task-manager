import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import useRouter from "@/hooks/useRouter";
import { LogOutIcon } from "lucide-react";
import { Button } from "../ui/button";
import { logoutAction } from "@/lib/handleLogout";

export default function ProfileButton({ user }) {
  const router = useRouter();

  const handleLogoutClick = () => {
    router.push("/logout");
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar>
          <AvatarFallback>
            {user.name
              ? user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
              : "NN"}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-52">
        {/* Top label: Name + Role */}
        <DropdownMenuLabel>
          <div className="font-semibold capitalize">{user.name}</div>
          <div className="text-xs text-gray-500">{user.role}</div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {/* Optional: smaller, less prominent info */}
        <DropdownMenuItem className="flex-col items-start text-xs text-muted-foreground">
          <div>UID: {user.uid}</div>
          <div>Email: {user.email}</div>
          <div>Points: {user.points}</div>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Links */}
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Team</DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Logout */}
        <DropdownMenuItem className="">
          <form action={logoutAction} className="w-full">
            <button className="bg-transparent flex gap-3 hover:bg-transparent w-full px-0 py-0 " >
              <LogOutIcon className="w-4 h-4" /> Logout
            </button>
          </form>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
