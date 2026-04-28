'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

function NavigationBar() {
  const path = usePathname();
  return (
    <div className='mx-auto'>
      <div className='flex gap-4' >
      <Link href='/meals'><p className={path === '/meals' ? 'text-orange-400' : undefined}>foodmeals</p></Link>
      {/* <Link href='/meals/shares'><p className={path.startsWith('/meals/shares') ? 'text-orange-400' : undefined} >shares</p></Link> */}
      <Link href='/community' className={path === '/community'  ? 'text-orange-400' : undefined} >foodcommunity</Link>
      </div>
    </div>
  )
}

export default NavigationBar
