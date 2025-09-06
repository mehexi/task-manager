import AllProjects from "./AllProjects";
import CreateProject from "./CreateProject";
import SearchBar from "./SearchBar";

export default function ProjectBar() {
  return (
    <div className=" h-full w-80 border-r p-3 flex flex-col gap-3">
      <SearchBar />
      <AllProjects />
    </div>
  )
}

