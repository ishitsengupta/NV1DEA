'use client'
import { useState } from 'react'
import { addDepartment, deleteDepartment } from '@/app/actions/departments'
import { Button } from '@/components/ui/button'
import { inputCls } from '@/components/ui/bits'
import { run } from './run'

export function AddDepartment() {
  const [name, setName] = useState('')
  return (
    <form
      className="flex gap-2"
      onSubmit={async (e) => { e.preventDefault(); if (await run(addDepartment({ name }), 'Department added')) setName('') }}
    >
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New department" className={inputCls + ' w-56'} />
      <Button type="submit">Add</Button>
    </form>
  )
}

export function DeleteDepartment({ id }: { id: string }) {
  return (
    <Button size="sm" variant="ghost" onClick={() => confirm('Delete department? Employees become unassigned.') && run(deleteDepartment(id), 'Deleted')}>
      Delete
    </Button>
  )
}
