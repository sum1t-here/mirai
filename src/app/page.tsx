"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "@/components/ui/button";

const Home = () => {
    // useQuery is a hook that will return the result of the query
    const projects = useQuery(api.projects.get);
    
    // useMutation is a hook that will return a function that can be called to execute the mutation
    const createProject = useMutation(api.projects.create);
    
    return (
        <div className="flex flex-col gap-2 p-4">
            <Button onClick={() => createProject({ name: "Project 1" })}>Create Project</Button>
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
