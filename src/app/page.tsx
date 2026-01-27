"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Home = () => {
    // useQuery is a hook that will return the result of the query
    const projects = useQuery(api.projects.get);
    
    // useMutation is a hook that will return a function that can be called to execute the mutation
    const createProject = useMutation(api.projects.create);

    const [isCreating, setIsCreating] = useState<boolean>(false);

    const handleCreateProject = async () => {
        if (isCreating) return;
        setIsCreating(true);
        try {
            await createProject({ name: "Project 1" });
        } catch (error) {
            console.error("Failed to create project", error);
        } finally {
            setIsCreating(false);
        }
    }
    
    return (
        <div className="flex flex-col gap-2 p-4">
            <Button onClick={handleCreateProject} disabled={isCreating}>Create Project</Button>
            {projects?.map((project) =>  (
                    <div key={project._id} className=" border-b border-gray-300 cursor-pointer flex flex-col">
                        <p>{project.name}</p>
                        <p>{project.ownerId}</p>
                    </div>
                )
            )}
        </div>
    );
}   

export default Home;