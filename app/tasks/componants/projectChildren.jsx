"use client"

import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, ChevronRight } from "lucide-react"

const ProjectChildren = ({ project }) => {
  return (
    <Collapsible key={project.id} className="pb-2">
      <CollapsibleTrigger className="flex justify-between w-full items-center text-start group">
        <div className="flex items-center gap-2 ">
          {/* Dot */}
          <span className="h-2 w-2 border-2 border-primary rotate-45 bg-transparent group-data-[state=open]:bg-primary" />
          <span className="max-w-52 truncate group-data-[state=open]:whitespace-normal group-data-[state=open]:break-words">
            {project.name}
          </span>
        </div>
        <ChevronDown className="transition-transform duration-300 ease-in-out group-data-[state=open]:rotate-180" />
      </CollapsibleTrigger>

      <CollapsibleContent
        className="pl-4 mt-2 space-y-1 border-l overflow-hidden transition-all duration-300 ease-in-out"
      >
        {project.tasks?.length ? (
          project.tasks.map((task) => (
            <div key={task.id} className="text-gray-300 text-sm flex items-center">
              <ChevronRight className="h-3 w-3 mr-1" />
              {task.title}
            </div>
          ))
        ) : (
          <p className="text-gray-500 italic text-sm">No tasks yet</p>
        )}

        {/* Bordered button */}
        <button className="text-primary border border-primary rounded px-2 py-1 text-sm hover:bg-primary/10 transition">
          + Create new task
        </button>
      </CollapsibleContent>
    </Collapsible>
  )
}

export default ProjectChildren
