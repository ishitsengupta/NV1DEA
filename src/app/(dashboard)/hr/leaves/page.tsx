import LeavesView from '@/components/views/LeavesView'

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams
  return <LeavesView base="/hr/leaves" status={status} />
}
