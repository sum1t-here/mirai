/* eslint-disable react-hooks/purity */

import { useMutation, useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";
import { useAuth } from "@clerk/nextjs";

export const useProject = (projectId: Id<"projects">) => {
    return useQuery(api.projects.getById, { id: projectId });
};

export const useProjects = () => {
    return useQuery(api.projects.getFull);
};

export const useProjectPartial = (limit: number) => {
    return useQuery(api.projects.getPartial, { 
        limit,
    });
};

export const useCreateProject = () => {
    // return useMutation(api.projects.create);

    const {userId} = useAuth();

    return useMutation(api.projects.create).withOptimisticUpdate(
        (localStore, args) => {

            // get the list of projects
            const existingProjects = localStore.getQuery(api.projects.getFull);

            // if the list is undefined, we can't optimistically update
            if(existingProjects !== undefined) {
               const now = Date.now();
               const newProject = {
                _id: crypto.randomUUID() as Id<'projects'>,
                _creationTime: now,
                name: args.name,
                ownerId: userId!,
                updatedAt: now,
               };
               
               // set the query with the new project at the front
               localStore.setQuery(api.projects.getFull, {}, [
                    newProject,
                    ...existingProjects,
               ])
            }
        }
    )
};  

export const useRenameProject = () => {
    return useMutation(api.projects.rename).withOptimisticUpdate(
        // localStore is the cache of the application
        (localStore, args) => {
            // get the specific project
            const existingProject = localStore.getQuery(api.projects.getById, { id: args.id });

            // update the specific project
            if (existingProject !== undefined && existingProject !== null) {
                localStore.setQuery(api.projects.getById, { id: args.id }, {
                    ...existingProject,
                    name: args.name,
                    updatedAt: Date.now(),
                });
            }

            // update the list of projects
            const existingProjects = localStore.getQuery(api.projects.getFull);
            if (existingProjects !== undefined) {
                localStore.setQuery(api.projects.getFull, {}, [
                    ...existingProjects.map((project) => {
                        return project._id === args.id ? {
                            ...project,
                            name: args.name,
                            updatedAt: Date.now(),
                        } : project;
                    }),
                ]);
            }
        }
    );
};
