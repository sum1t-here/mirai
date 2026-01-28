"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Demo() {

    const [loadingBlocking, setLoadingBlocking] = useState<boolean>(false);
    const [loadingBackground, setLoadingBackground] = useState<boolean>(false);

    const handleBlocking = async () => {
        setLoadingBlocking(true);
        await fetch("/api/demo/blocking", {
            method: "POST",
        });
        setLoadingBlocking(false);
    }

    const handleBackground = async () => {
        setLoadingBackground(true);
        await fetch("/api/demo/background", {
            method: "POST",
        });
        setLoadingBackground(false);
    }

    return (
        <div>
            <h1>demo</h1>
            <Button onClick={handleBlocking} disabled={loadingBlocking}>{loadingBlocking ? "Loading..." : "Blocking"}</Button>
            <Button onClick={handleBackground} disabled={loadingBackground}>{loadingBackground ? "Loading..." : "Background"}</Button>
        </div>
    );
}