import { LayoutDashboard, ListTodo, UserRoundIcon, Users, UserSquare2Icon } from "lucide-react"
import { usePathname } from "next/navigation"
import React, { useMemo } from "react"

const useRouter = () => {
  const pathName = usePathname()

  const routes = useMemo(
    () => [
      {
        path: "/",
        name: "Dashboard",
        icon: LayoutDashboard,
        active: pathName === "/"
      },
      {
        path: "/teams",
        name: "Teams",
        icon: Users,
        active: pathName.startsWith("/teams"),
      },
      {
        path: '/tasks',
        name: "Tasks",
        icon: ListTodo,
        active: pathName.startsWith("/tasks"),
      }
    ], [pathName]
  )

  return routes
}
export default useRouter
