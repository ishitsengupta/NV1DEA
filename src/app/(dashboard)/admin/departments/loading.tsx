import { TableSkeleton } from '@/components/ui/Skeleton'

export default function Loading() {
  return <TableSkeleton cols={3} rows={5} action />
}
