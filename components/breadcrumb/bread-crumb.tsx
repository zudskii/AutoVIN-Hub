import { Slash } from "lucide-react";

import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import React from "react";

interface BreadcrumbItem {
    label: string;
    href: string | null; // Use `null` for the current page
}

interface BreadcrumbProps {
    items: BreadcrumbItem[];
}

export function DynamicBreadcrumb({ items }: { items: any }) {
    return (
        <Breadcrumb className="flex flex-wrap items-center space-x-2 text-sm sm:text-base">
            <BreadcrumbList className="flex flex-wrap items-center gap-2">
                {items.map((item: any, index: number) => (
                    <React.Fragment key={index}>
                        <BreadcrumbItem>
                            {item.href ? (
                                <BreadcrumbLink href={item.href} className="text-blue-500 hover:underline">
                                    {item.label}
                                </BreadcrumbLink>
                            ) : (
                                <span className="font-semibold text-gray-700">{item.label}</span>
                            )}
                        </BreadcrumbItem>
                        {index < items.length - 1 && (
                            <BreadcrumbSeparator>
                                <Slash className="w-4 h-4 text-gray-400" />
                            </BreadcrumbSeparator>
                        )}
                    </React.Fragment>
                ))}
            </BreadcrumbList>
        </Breadcrumb>
    );
}
