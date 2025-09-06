"use client"
import Image from "next/image";
import SideBarButton from "./SideBarButton";
import useRouter from "@/hooks/useRouter";

export default function SideBar() {
  const routes = useRouter()
  return (
    <div className="w-14 border-r flex flex-col items-center p-3 gap-6 max-sm:hidden">
      <Image width={30} height={30} alt="" src='/favicon.ico' className="" />
      <div className="flex flex-col gap-3">
        {routes.map((route) => (
          <SideBarButton key={route.path} {...route} />
        ))}
      </div>
    </div>
  )
}

