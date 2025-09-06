"use client"

import useHandleProject from "../hook/useHandleProjects"
import ProjectChildren from "./projectChildren"

export default function AllProjects() {
  const { data, isLoading, isError } = useHandleProject()

  const projects = [
    ...(data?.Project || []),
    ...(data?.team?.projects || []),
  ]

  // Skeleton loader component
  const SkeletonProject = () => (
    <div className="border p-4 rounded-lg shadow animate-pulse space-y-2">
      <div className="h-4 bg-secondary rounded w-3/4"></div>
      <div className="h-3 bg-secondary rounded w-1/2"></div>
      <div className="h-3 bg-secondary rounded w-5/6"></div>
    </div>
  )

  if (isError)
    return (
      <p className="text-red-500 text-center py-10">
        Failed to load projects.
      </p>
    )

  return (
    <div className="space-y-2">
      {isLoading
        ? Array.from({ length: 2 }).map((_, i) => <SkeletonProject key={i} />)
        : projects.map((project) => <ProjectChildren project={project} key={project.id} />)}
    </div>
  )
}
