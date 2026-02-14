"use client";

import { Button } from "@/components/ui/button";
import { Id } from "../../../../convex/_generated/dataModel";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Poppins } from "next/font/google";
import { UserButton } from "@clerk/nextjs";
import { useProject, useRenameProject } from "../hooks/use-projects";
import { useState } from "react";
import { 
    Tooltip, 
    TooltipContent, 
    TooltipTrigger 
} from "@/components/ui/tooltip";
import { CloudCheckIcon, Loader } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const font = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"]
});

export const Navbar = ({projectId}: {projectId: Id<"projects">}) => {
    const project = useProject(projectId);
    const renameProject = useRenameProject();
    const [isRenaming, setIsRenaming] = useState(false);
    const [name, setName] = useState("");

    const handleStartRename = () => {
        if(!project) return;
        setName(project.name);
        setIsRenaming(true);
    }

    const handleSubmit = () => {
        setIsRenaming(false);
        const trimmedName = name.trim();
        if(!project || trimmedName === project.name) return;
        renameProject({
            id: project._id,
            name: trimmedName
        });
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if(e.key === "Enter") {
            handleSubmit();
        } else if (e.key === "Escape") {
            setIsRenaming(false);
        }
    }
    
    return (
        <nav className="flex justify-between items-center gap-x-4 p-2 bg-sidebar border-b">
            <div className="flex items-center gap-2">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/" className="flex items-center gap-1.5" asChild>
                            {/* ! important is used to override the default styles of the button */}
                            <Button variant="ghost" size="sm" className="w-fit! p-1.5! h-7!" asChild>
                                <Link href="/">
                                    <Image 
                                        src="/logo.svg" 
                                        alt="Logo" 
                                        width={20} 
                                        height={20} 
                                    />
                                    <span className={cn(
                                        "text-sm font-medium",
                                        font.className
                                    )}>MIRAI</span>
                                </Link>
                            </Button>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="ml-0!"/>
                    <BreadcrumbItem>
                        {isRenaming ? 
                            <input
                                autoFocus
                                type="text"
                                value={name}    
                                onChange={(e) => setName(e.target.value)}
                                onFocus={(e) => e.target.select()}
                                onBlur={handleSubmit}
                                onKeyDown={handleKeyDown}
                                className="text-sm bg-transparent text-foreground outline-none focus:ring-1 focus:ring-inset focus:ring-ring font-medium max-w-40 truncate"

                            /> : 
                            <BreadcrumbPage onClick={handleStartRename} className={cn(
                                "text-sm font-medium truncate max-w-[200px]",
                                font.className
                            )}>
                                {project?.name ?? "Loading..."}
                            </BreadcrumbPage>
                        }
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            {project?.importStatus === "importing" ? (
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Loader className="size-4 animate-spin text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Importing...</p>
                    </TooltipContent>
                </Tooltip>
            ): (
                project?.updatedAt && (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <CloudCheckIcon className="size-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                            Saved{" "}
                            {formatDistanceToNow(project.updatedAt, {addSuffix: true})}
                        </TooltipContent>
                    </Tooltip>
                )
            )}
            </div>

            <div className="flex items-center gap-2">
                <UserButton/>
            </div>
        </nav>
    );
}