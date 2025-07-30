import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export function ProfileSkeleton() {
    return (
        <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
            {/* Profile card skeleton */}
            <Card className="mb-6">
                <CardContent className="flex flex-col sm:flex-row items-center p-6">
                    <Skeleton className="h-16 w-16 rounded-full mb-4 sm:mb-0 sm:mr-4" />
                    <div className="text-center sm:text-left">
                        <Skeleton className="h-6 w-32 mb-2" />
                        <Skeleton className="h-4 w-40" />
                    </div>
                </CardContent>
            </Card>

            

            {/* General settings card skeleton */}
            <Card className="mb-6">
                <CardHeader>
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-4 w-64" />
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index}>
                            <Skeleton className="h-4 w-32 mb-2" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* Account settings card skeleton */}
            <Card className="mb-6">
                <CardHeader>
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-4 w-64" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Skeleton className="h-4 w-20 mb-2" />
                        <div className="flex space-x-2 items-end">
                            <Skeleton className="h-10 flex-grow" />
                            <Skeleton className="h-10 w-32" />
                        </div>
                    </div>
                </CardContent>
                <div className="flex justify-end p-6 pt-0">
                    <Skeleton className="h-10 w-32" />
                </div>
            </Card>
        </div>
    )
}
