import { useProjectPartial } from "../hooks/use-projects";
import { Spinner } from "@/components/ui/spinner";
import { Kbd } from "@/components/ui/kbd";
import { Doc } from "../../../../convex/_generated/dataModel";
import Link from "next/link";
import { AlertCircleIcon, ArrowRightIcon, GlobeIcon, Loader2Icon } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { FaGithub } from "react-icons/fa";

interface ProjectListProps {
    onViewAll: () => void;
}

const formatTimeStamp = (timestamp: number) => {
    return formatDistanceToNow(new Date(timestamp), {
        addSuffix: true,
    });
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

const ContinueCard = ({
    data,
}: {data: Doc<'projects'>}) => {
    return(
        <div className="border border-border bg-card rounded-none p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <div className="flex flex-col items-start gap-2">
                    <div className="flex items-center gap-2">
                        {getProjectIcon(data)}
                        <span className="text-sm text-foreground/60 font-medium hover:text-foreground py-1 flex items-center justify-between w-full group">
                        <Link href={`/projects/${data._id}`}>
                            {data.name}
                        </Link>
                        </span>
                    </div>

                    <span className="text-xs text-muted-foreground group-hover:text-foreground/60 transition-colors">
                    {formatTimeStamp(data.updatedAt)}
                </span>
                </div>
                <ArrowRightIcon className="size-4 text-muted-foreground"/>
            </div>
        </div>
    )
}

const ProjectItem = ({
    data,   
}: {
    data: Doc<'projects'>;
}) => {
    return (
        <Link href={`/projects/${data._id}`} className="text-sm text-foreground/60 font-medium hover:text-foreground py-1 flex items-center justify-between w-full group">
            <div className="flex items-center gap-2 transition-colors group-hover:text-foreground">
                {getProjectIcon(data)}
                <span className="truncate max-w-[240px]">
                    {data.name}
                </span>
            </div>
            <span className="text-xs text-muted-foreground group-hover:text-foreground/60 transition-colors">
                {formatTimeStamp(data.updatedAt)}
            </span>
        </Link>
    );
};

export const ProjectList = ({onViewAll}: ProjectListProps) => {
    const projects = useProjectPartial(6);

    // undefined -> loading (check convex docs)
    if(projects === undefined) {
        return <Spinner className="size-4 text-ring"/>
    }

    const [mostRecent, ...rest] = projects;

    return (
        <div className="flex flex-col gap-4">
        <ContinueCard data={mostRecent}/>
            {rest.length > 0 && (
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-muted-foreground">
                            Recent Projects
                        </span>
                        <button onClick={onViewAll} className="h-auto p-0 text-xs flex items-center gap-2">
                            <span>View All</span>
                            <Kbd className="bg-accent border">⌘K</Kbd>
                        </button>
                    </div>
                    <ul className="flex flex-col">
                        {rest.map((project) => (
                            <ProjectItem 
                                key={project._id} 
                                data={project} 
                            />
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};