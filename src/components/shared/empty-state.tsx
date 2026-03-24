"use client";

import { Inbox } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type EmptyStateProps = {
  title?: string;
  message?: string;
  icon?: React.ReactNode;
};

export function EmptyState({
  title = "No data found",
  message = "There's nothing to display here yet.",
  icon,
}: EmptyStateProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
        {icon || <Inbox className="text-muted-foreground h-10 w-10" />}
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-muted-foreground text-sm">{message}</p>
        </div>
      </CardContent>
    </Card>
  );
}
