"use client";

import { cn } from "@/lib/utils";
import { Id } from "../../../../convex/_generated/dataModel";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";

const Tab = ({label, isActive, onclick} : {
    label: string;
    isActive: boolean;
    onclick: () => void;
}) => {
    return (
        <div
            onClick={onclick}
            className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium transition-colors text-muted-foreground border-r hover:bg-accent/50", 
                isActive && "bg-background text-foreground"
            )}
        >
            <span className="text-sm">{label}</span>
        </div>
    );
}

export const ProjectIdView = ({projectId}: {projectId: Id<"projects">}) => {
    const [isActiveView, setIsActiveView] = useState<"editor" | "preview">("editor");
    return (
        <div className="h-full flex flex-col">
            <nav className="h-[35px] flex items-center bg-sidebar border-b">
                <Tab
                    label="Code"
                    isActive={isActiveView === "editor"}
                    onclick={() => setIsActiveView("editor")}
                />
                <Tab
                    label="Preview"
                    isActive={isActiveView === "preview"}
                    onclick={() => setIsActiveView("preview")}
                />
                <div className="flex-1 flex justify-end h-full">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium transition-colors text-muted-foreground border-l hover:bg-accent/50 cursor-pointer">
                        <FaGithub className="size-3.5"/>
                        <span className="text-sm">Export</span>
                    </div>
                </div>
            </nav>
            <div className="flex-1 relative">
                <div className={cn(
                    "absolute inset-0",
                    isActiveView === "editor" ? "" : "hidden"
                )}>
                    <div>
                        Editor
                    </div>
                </div>
                <div className={cn(
                    "absolute inset-0",
                    isActiveView === "preview" ? "" : "hidden"
                )}>
                    <div>
                        Preview
                    </div>
                </div>
            </div>
        </div>
    );
}