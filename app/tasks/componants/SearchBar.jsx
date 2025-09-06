import CreateProject from "@/app/tasks/componants/CreateProject";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="flex gap-3 align-middle ">
      <div className="relative w-full">
        <Input
          className="focus-visible:ring-0 focus-visible:outline-none focus:border-none pl-10"
          placeholder="Search..."
        />
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
          size={16}
        />
      </div>
      <CreateProject />
    </div>
  );
}
