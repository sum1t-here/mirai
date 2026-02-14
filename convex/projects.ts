import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { verifyAuth } from "./auth";

/*//////////////////////////////////////////////////////////////
                    CREATE PROJECT (WRITE)
//////////////////////////////////////////////////////////////*/
export const create = mutation({
    // define what args this mutation takes
    args: v.object({
        name: v.string(),
    }),

    // handler is the function that will be called when the mutation is executed
    handler: async ( ctx, args ) => {

        // const identity = await ctx.auth.getUserIdentity();

        // if (!identity) {
        //     throw new Error("Unauthorized");
        // }

        const identity = await verifyAuth(ctx);

        const projectId = await ctx.db.insert("projects", {
            name: args.name,
            ownerId: identity?.subject,
            updatedAt: Date.now(),
        });

        return projectId;
    }
});

/*//////////////////////////////////////////////////////////////
                    GET PROJECTS (READ)
//////////////////////////////////////////////////////////////*/
export const getPartial = query({
    args: {limit: v.number()},
    handler: async (ctx, args) => {
        // prevent unauthenticated users from accessing the data
        // const identity = await ctx.auth.getUserIdentity();
        // if (!identity) {
        //     return [];
        // }

        const identity = await verifyAuth(ctx);
        // collect is a function that will return all the documents in the collection
        // const projects = await ctx.db.query("projects").collect();

        // const query = await ctx.db.query("projects").withIndex("byOwner", (q) => q.eq("ownerId", identity.subject)).collect();

        const query = await ctx.db
                        .query("projects")
                        .withIndex("byOwner", (q) => q.eq("ownerId", identity.subject))
                        .order("desc")
                        .take(args.limit);

        return query;
    }
});

export const getFull = query({
    args: {},
    handler: async (ctx) => {
        const identity = await verifyAuth(ctx);
        
        return await ctx.db
            .query("projects")
            .withIndex("byOwner", (q) => q.eq("ownerId", identity.subject))
            .order("desc")
            .collect();
    }
});

export const getById = query({
    args: {id: v.id("projects")},
    handler: async (ctx, args) => {
        const identity = await verifyAuth(ctx);
        
        const project = await ctx.db.get("projects", args.id);
        if (!project) {
            throw new Error("Project not found");
        }
        if (project.ownerId !== identity?.subject) {
            throw new Error("Unauthorized access to this project");
        }
        return project;
    }
});

export const rename = mutation({
    args: {id: v.id("projects"), name: v.string()},
    handler: async (ctx, args) => {
        const identity = await verifyAuth(ctx);
        
        const project = await ctx.db.get("projects", args.id);
        if (!project) {
            throw new Error("Project not found");
        }
        if (project.ownerId !== identity?.subject) {
            throw new Error("Unauthorized access to this project");
        }
        await ctx.db.patch(args.id, {name: args.name, updatedAt: Date.now()});
    }
});