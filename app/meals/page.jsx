import MealsGrid from '@/components/meals/MealsGrid'
import classes from './page.module.css'
import Link from 'next/link'

function MealsPage() {
  return (
    <>
   <header className={classes.header}>
    <h1>
      Delicious meals,created 
      <span className={classes.highlight}> by you</span>
    </h1>
   <p> 
    choose your favourite recipe and cook it by yourself.It is easy as 1 2 3
   </p>
   <p className={classes.cta}>
    <Link href='/meals/shares'>share your favourite recipe</Link>
   </p>
   </header>
   <main className={classes.main}>
    <MealsGrid meals={[]}/>
   </main>
    </>
  )
}

export default MealsPage
