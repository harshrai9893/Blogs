import React from 'react'

const Header = () => {
  return (
    <div className="w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#540863] backdrop-blur">
         <header className="w-11/12 max-w-3xl mx-auto py-5 flex items-center justify-center">
           <h1 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">Daily 
            <span className="text-indigo-600 dark:text-indigo-400">Blogs</span></h1>
         </header>
    </div>
  )
}

export default Header 