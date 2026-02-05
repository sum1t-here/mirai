"use client";

import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";
import { SparkleIcon } from "lucide-react";
import { Poppins } from "next/font/google";
import { FaGithub } from "react-icons/fa";
import {
    adjectives,
    animals,
    colors,
    uniqueNamesGenerator
} from "unique-names-generator";
import { ProjectList } from "./project-list";
import { useCreateProject } from "../hooks/use-projects";
import { useEffect, useState } from "react";
import { ProjectComandDialog } from "./projects-command-dialog";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export const ProjectsView = () => {
    const createProject = useCreateProject();

    const [commandDialogOpen, setCommandDialogOpen] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey || e.metaKey) {
                  if (e.key === "k") {
                    e.preventDefault();
                    setCommandDialogOpen((prev) => !prev);
                }
            }
        }
        document.addEventListener("keydown", handleKeyDown);

        // cleanup
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        }
    }, [])

    return (
        <>
        <ProjectComandDialog
            open={commandDialogOpen}
            onOpenChange={setCommandDialogOpen}
        />
        <div className="min-h-screen bg-sidebar flex flex-col items-center justify-center p-6 md:p-16">
            <div className="w-full max-w-sm mx-auto flex flex-col gap-4 items-center">
                <div className="flex justify-between gap-4 w-full items-center">
                    <div className="flex items-center gap-2 w-full group/logo">
                        <svg fill="none" height={48} viewBox="0 0 48 48" width={48}>
                            <path clipRule="evenodd" fillRule="evenodd"
                                d="m16.1746 28.4936 4.5688 4.5688c2.7804 2.7803 7.2882 2.7803 10.0686 0 .9169-.917 1.5315-2.0218 1.8436-3.1906l3.1906 3.1906c2.7804 2.7803 7.2882 2.7803 10.0685 0 2.7804-2.7804 2.7804-7.2882 0-10.0685l-10.0685-10.0686c-2.7803-2.7803-7.2882-2.7803-10.0685 0-.917.917-1.5315 2.0219-1.8436 3.1907l-3.1907-3.1907c-2.7803-2.7803-7.2881-2.7803-10.0685.0001l-8.28554 8.2855c-3.185813 3.1858-3.185813 8.351 0 11.5369 3.18581 3.1858 8.35104 3.1858 11.53684 0 1.206-1.206 1.9555-2.6957 2.2484-4.2542zm2.0517-13.0511c-1.3902-1.3902-3.6441-1.3902-5.0343 0-1.3895 1.3896-1.3901 3.6421-.0017 5.0325l10.0703 10.0703c1.3901 1.3901 3.6441 1.3901 5.0342 0 1.3895-1.3895 1.3902-3.6417.0022-5.0321zm-6.8172 8.2855-3.25132-3.2513-3.25129 3.2513c-1.79564 1.7957-1.79564 4.707 0 6.5026 1.79564 1.7957 4.70695 1.7957 6.50261 0 1.7956-1.7956 1.7956-4.7069 0-6.5026zm16.8828-3.2542c-1.3872-1.3904-1.3863-3.6421.0029-5.0313 1.3902-1.3902 3.6441-1.3902 5.0343 0l10.0685 10.0685c1.3902 1.3902 1.3902 3.6441 0 5.0343-1.3902 1.3901-3.6441 1.3901-5.0342 0z"
                                fill="#fff"/>
                        </svg>
                        <h1 className={cn(
                            "text-4xl md:text-5xl font-semibold",
                            poppins.className
                        )}>
                            MIRAI
                        </h1>
                    </div>
                </div>
                <div className="flex flex-col gap-4 w-full">
                    <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" onClick={() => {
                            const projectName = uniqueNamesGenerator({
                                dictionaries: [adjectives, animals, colors],
                                separator: "-",
                                length: 3,
                            });
                            createProject({
                                name: projectName                                
                            });
                        }} className="h-full items-start justify-start p-4 bg-background border flex flex-col gap-6 rounded-none">
                            <div className="flex items-center justify-between w-full">
                                <SparkleIcon className="size-4"/>
                                <Kbd className="bg-accent border">⌘J</Kbd>
                            </div>
                            <div>
                                <span className="text-sm">
                                    New
                                </span>
                            </div>
                        </Button>
                        <Button variant="outline" onClick={() => { }} className="h-full items-start justify-start p-4 bg-background border flex flex-col gap-6 rounded-none">
                            <div className="flex items-center justify-between w-full">
                                <FaGithub className="size-4"/>
                                <Kbd className="bg-accent border">⌘I</Kbd>
                            </div>
                            <div>
                                <span className="text-sm">
                                    Import
                                </span>
                            </div>
                        </Button>
                    </div>
                    <ProjectList onViewAll={() => { setCommandDialogOpen(true) }} />
                </div>
            </div>
        </div>
        </>
    );
};