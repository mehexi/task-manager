"use client"

import SideBarButton from "./SideBarButton"
import useRouter from "@/hooks/useRouter"

export default function BottomBar() {
  const routes = useRouter()

  return (
    <div className="fixed bottom-0 left-0 w-full border-t bg-background flex justify-around items-center p-2 sm:hidden z-50">
      {routes.map((route) => (
        <SideBarButton key={route.path} {...route} />
      ))}
    </div>
  )
}
