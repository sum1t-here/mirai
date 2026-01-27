"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

const Home = () => {
    const tasks = useQuery(api.tasks.get); 
    return (
        <div className="flex flex-col gap-2 p-4">
            {tasks?.map((task) =>  (
                    <div key={task._id} className=" border-b border-gray-300 cursor-pointer flex flex-col">
                        <p>{task.text}</p>
                        <p> Is completed: {`${task.isCompleted}`}</p>
                    </div>
                )
            )}
        </div>
    );
}   

export default Home;
