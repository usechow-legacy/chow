"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ImageIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import AddMediaForm from "./add-media-form";
import { Media } from "@/lib/entities/media.entity";
import UpdateMediaForm from "./update-media-form";

export default function MediaDialog({ children, media = undefined }: { children: React.ReactNode; media?: Media }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild className="cursor-pointer">
        {children}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-tertiary">
          <div className="flex items-center justify-center text-dark-gray border border-tertiary rounded-md shadow-sm size-12">
            <ImageIcon className="size-5" />
          </div>

          <div className="space-y-1">
            <DialogTitle>{!!media ? "Upload new media" : "Update media"}</DialogTitle>
            <DialogDescription>Add your files here. Max file size is 50 MB.</DialogDescription>
          </div>
        </DialogHeader>

        {!!media ? (
          <UpdateMediaForm dialogState={{ open, setOpen }} media={media} />
        ) : (
          <AddMediaForm dialogState={{ open, setOpen }} />
        )}
      </DialogContent>
    </Dialog>
  );
}
