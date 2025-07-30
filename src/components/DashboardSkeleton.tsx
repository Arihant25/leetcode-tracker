import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function DashboardSkeleton() {
    return (
        <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
            {/* Header skeleton */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-2">
                <Skeleton className="h-10 w-64" />
                <div className="flex space-x-2">
                    <Skeleton className="h-10 w-32" />
                    <Skeleton className="h-10 w-24" />
                    <Skeleton className="h-10 w-24" />
                </div>
            </div>

            {/* Filter buttons skeleton */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-10 w-32" />
            </div>

            {/* Table skeleton */}
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>
                                <Skeleton className="h-6 w-16" />
                            </TableHead>
                            <TableHead>
                                <Skeleton className="h-6 w-20" />
                            </TableHead>
                            <TableHead>
                                <Skeleton className="h-6 w-20" />
                            </TableHead>
                            <TableHead>
                                <Skeleton className="h-6 w-12" />
                            </TableHead>
                            <TableHead>
                                <Skeleton className="h-6 w-32" />
                            </TableHead>
                            <TableHead>
                                <Skeleton className="h-6 w-16" />
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {Array.from({ length: 5 }).map((_, index) => (
                            <TableRow key={index}>
                                <TableCell>
                                    <Skeleton className="h-4 w-48" />
                                </TableCell>
                                <TableCell>
                                    <Skeleton className="h-6 w-16 rounded-full" />
                                </TableCell>
                                <TableCell>
                                    <Skeleton className="h-4 w-20" />
                                </TableCell>
                                <TableCell>
                                    <div className="flex gap-1 flex-wrap">
                                        <Skeleton className="h-5 w-12 rounded-full" />
                                        <Skeleton className="h-5 w-16 rounded-full" />
                                        <Skeleton className="h-5 w-14 rounded-full" />
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Skeleton className="h-4 w-12" />
                                </TableCell>
                                <TableCell>
                                    <Skeleton className="h-8 w-8 rounded" />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
