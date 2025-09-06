"use client";
import { useState, useEffect, startTransition } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Label } from "@radix-ui/react-dropdown-menu";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useActionState } from "react";
import createProject from "@/app/tasks/action/createProject";
import { useQueryClient } from "@tanstack/react-query";

export default function CreateProject() {
  const [open, setOpen] = useState(false);
  const [state, addProject] = useActionState(createProject, null);
  const queryClient = useQueryClient()

  const handleSubmit = (e) => {
    e.preventDefault();
    const formdata = new FormData(e.target);
    startTransition(() => addProject(formdata));
  };

  useEffect(() => {
    if (state?.success) {
      setOpen(false);
    }
    queryClient.invalidateQueries("user-projects");
  }, [state?.success]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button size="icon" variant="secondary">
              <Plus />
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent className="bg-secondary text-secondary-foreground" side="bottom">
          <p>Create New Project</p>
        </TooltipContent>
      </Tooltip>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Project</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Project Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Project Name</Label>
            <Input id="name" name="name" placeholder="Enter project name" required />
            {state?.errors?.name && <p className="text-sm text-red-500">{state.errors.name}</p>}
          </div>

          {/* Profile Name + Amount */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="profileName">Profile Name</Label>
              <Input id="profileName" name="profileName" placeholder="Enter profile name" required />
              {state?.errors?.profileName && <p className="text-sm text-red-500">{state.errors.profileName}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" name="amount" type="number" step="0.01" placeholder="Enter amount" required />
              {state?.errors?.amount && <p className="text-sm text-red-500">{state.errors.amount}</p>}
            </div>
          </div>

          {/* Client Name + Order ID */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="clientName">Client Name</Label>
              <Input id="clientName" name="clientName" placeholder="Enter client name" required />
              {state?.errors?.clientName && <p className="text-sm text-red-500">{state.errors.clientName}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="orderId">Order ID</Label>
              <Input id="orderId" name="orderId" placeholder="Enter order ID" required />
              {state?.errors?.orderId && <p className="text-sm text-red-500">{state.errors.orderId}</p>}
            </div>
          </div>

          {/* Delivery Last Time */}
          <div className="space-y-2">
            <Label htmlFor="deliveryLastTime">Delivery Last Time</Label>
            <Input id="deliveryLastTime" name="deliveryLastTime" type="datetime-local" required />
            {state?.errors?.deliveryLastTime && (
              <p className="text-sm text-red-500">{state.errors.deliveryLastTime}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" placeholder="Enter project description" />
            {state?.errors?.description && <p className="text-sm text-red-500">{state.errors.description}</p>}
          </div>

          <div className="flex justify-end">
            <Button type="submit">Create</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
