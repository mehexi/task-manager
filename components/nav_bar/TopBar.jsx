"use client"

import { DarkToggle } from "./DarkToggle"
import useRouter from "@/hooks/useRouter"
import ProfileButton from "./ProfileButton"

const TopBar = ({ user }) => {
  const routes = useRouter()
  const activeRoute = routes.find((route) => route.active)

  return (
    <div className="h-12 border-b flex-shrink-0 bg-background left-20 w-full flex justify-between items-center px-3 max-sm:px-4 ml-auto max-sm:rounded-t-none max-sm:rounded-b-2xl">
      <div className="flex">
        <h1 className="text-2xl font-semibold text-secondary-foreground">
          {activeRoute?.name ?? "Page"}
        </h1>
      </div>
      <div className="flex gap-3">
        <DarkToggle />
        <ProfileButton user={user} />
      </div>
    </div>
  )
}

export default TopBar
