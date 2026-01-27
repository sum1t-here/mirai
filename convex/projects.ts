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
        await ctx.db.insert("projects", {
            name: args.name,
            ownerId: "123",
        });
    }
})

/*//////////////////////////////////////////////////////////////
                    GET PROJECTS (READ)
//////////////////////////////////////////////////////////////*/
export const get = query({
    args: {},
    handler: async (ctx) => {
        // collect is a function that will return all the documents in the collection
        const projects = await ctx.db.query("projects").collect();
        return projects;
    }
})