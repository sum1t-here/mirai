import { useRouter } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { AlertCircleIcon, GlobeIcon, Loader2Icon } from "lucide-react";
import {
    CommandDialog,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
} from "@/components/ui/command";
import { useProjects } from "../hooks/use-projects";
import { Doc } from "../../../../convex/_generated/dataModel";

interface ProjectCommandDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

const getProjectIcon = (project: Doc<'projects'>) => {
    if (project.importStatus === "completed") {
        return <FaGithub className="size-4"/>
    }

    if (project.importStatus === "failed") {
        return <AlertCircleIcon className="size-4"/>
    }

    if (project.importStatus === "importing") {
        return <Loader2Icon className="size-4 animate-spin"/>
    }

    return <GlobeIcon className="size-4"/>
};

export const ProjectComandDialog = ({open, onOpenChange}: ProjectCommandDialogProps) => {
    const router = useRouter();
    const projects = useProjects();
    const handleSelectProject = (projectId: string) => {
        router.push(`/projects/${projectId}`);
        onOpenChange(false);
    }

    return(
        <CommandDialog 
            open={open} 
            onOpenChange={onOpenChange}
            title="Search projects"
            description="Search and navigate to your projects"
        >
            <CommandInput placeholder="Search projects..."/>
            <CommandList>
                <CommandEmpty>No projects found.</CommandEmpty>
                <CommandGroup heading="Projects">
                    {projects?.map((project) => (
                        <CommandItem
                            key={project._id}
                            value={project.name}
                            onSelect={() => handleSelectProject(project._id)}
                        >
                            {getProjectIcon(project)}
                            {project.name}
                        </CommandItem>
                    ))}
                </CommandGroup>
            </CommandList>

        </CommandDialog>
    )
};