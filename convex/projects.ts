import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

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

        const identity = await ctx.auth.getUserIdentity();

        if (!identity) {
            throw new Error("Unauthorized");
        }

        await ctx.db.insert("projects", {
            name: args.name,
            ownerId: identity?.subject,
        });
    }
})

/*//////////////////////////////////////////////////////////////
                    GET PROJECTS (READ)
//////////////////////////////////////////////////////////////*/
export const get = query({
    args: {},
    handler: async (ctx) => {
        // prevent unauthenticated users from accessing the data
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            return [];
        }
        // collect is a function that will return all the documents in the collection
        // const projects = await ctx.db.query("projects").collect();

        const projects = await ctx.db.query("projects").withIndex("byOwner", (q) => q.eq("ownerId", identity.subject)).collect();
        return projects;
    }
})