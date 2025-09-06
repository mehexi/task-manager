"use client"
import React from "react"
import { Button } from "../ui/button"
import { useRouter } from "next/navigation"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"


const SideBarButton = ({ path, name, icon: Icon, active }) => {
  const router = useRouter()

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onMouseEnter={() => router.prefetch(path)}
          variant={active ? "default" : "ghost"}
          onClick={() => router.push(path)}
          className={`${active ? "bg-primary/20" : ""} hover:bg-primary/20`}
        >
          <Icon
            className={`${active ? "text-primary font-bold" : ""}`}
          />
          <h1 className="sr-only">{name}</h1>
        </Button >
      </TooltipTrigger>
      <TooltipContent className="bg-secondary text-secondary-foreground" side="right">
        <p>{name}</p>
      </TooltipContent>
    </Tooltip>
  )
}

export default SideBarButton
