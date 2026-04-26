import React from 'react'
import Link from 'next/link'
function NavigationBar() {
  return (
    <div className='mx-auto'>
 {/* <h1 style={{ color: 'white', textAlign: 'center' }}>
        Time to get started!
      </h1> */}
      <div className="text-white flex gap-2">
      <Link href='/meals'><p className='hover:text-red-600 active:text-orange-500  border lg:p-1 rounded'>foodmeals</p></Link>
      <Link href='/meals/shares'><p className='hover:text-red-600 active:text-orange-500 border lg:p-1 rounded' >shares</p></Link>
      <Link href='/community' className='hover:text-red-600 active:text-orange-500 border lg:p-1 rounded' >foodcommunity</Link>
      </div>
    </div>
  )
}

export default NavigationBar
