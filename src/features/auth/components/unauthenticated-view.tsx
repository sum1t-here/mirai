import { ShieldAlertIcon } from "lucide-react";

import {
    Item,
    ItemContent,
    ItemDescription,
    ItemTitle,
    ItemMedia
} from "@/components/ui/item";

export const UnauthenticatedView = () => {
    return (
        <div className="flex items-center justify-center h-screen bg-background">
            <div className="w-full max-w-lg bg-muted">
                <Item variant="outline">
                    <ItemMedia variant="icon">
                        <ShieldAlertIcon className="w-12 h-12 text-destructive" />
                    </ItemMedia>
                    <ItemContent>
                        <ItemTitle className="text-destructive">You are not authenticated</ItemTitle>
                        <ItemDescription>Please sign in to continue</ItemDescription>
                    </ItemContent>
                </Item>
            </div>
        </div>
    );
}