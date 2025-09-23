export default function BookCardSkeleton() {
    return(
        <li className="border rounded-lg p-4 shadow animate-pulse flex gap-4">
            <div className="bg-gray-300 w-24 h-32 rounded"></div>
            <div className="flex-1 space-y-2">
                <div className="h-6 bg-gray-300 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                <div classname="h-4 bg-gray-300 rounded w-1/4"></div>
            </div>
        </li>
    );
}