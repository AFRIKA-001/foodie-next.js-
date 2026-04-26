import React from 'react'
import Link from 'next/link'
import Logo from './public/images/logo.png'
import Image from 'next/image'
import NavigationBar from './NavigationBar'
function MainHeader() {
  return <header className='flex items-center mt-4'>
<Link href='/' className='flex items-center text-sm lg:text-xl text-yellow-600'>
<Image 
src={Logo}
 alt='logo image' 
 className='lg:ml-4 lg:w-20 w-12 lg:h-20 h-12'
 />
 foodie
</Link>
<NavigationBar/>

  </header>
    
      
    
  
}

export default MainHeader
