import React from 'react'
import {useContext} from 'react'
import { AppContext } from '../Context/AppContext'

const Pagenation = () => {
  const {page,handlePageChange, totalPages} = useContext(AppContext);
  return(
    <div className="w-11/12 max-w-3xl mx-auto my-8">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t 
      border-slate-200 dark:border-slate-800 pt-4">
        <div className="flex gap-4">
        {page > 1 &&
        (<button className="px-4 py-2 text-sm rounded-lg border border-[#540863] dark:border-[#540863]
           bg-[#540863] transition"
        onClick={()=>handlePageChange(page-1)}>
          Previous
        </button>)
        }

        {page < totalPages &&
        (<button className="px-4 py-2 text-sm rounded-lg border border-[#540863] dark:border-[#540863]
           bg-[#540863] transition"
        onClick={()=>handlePageChange(page+1)}>
          Next
        </button>)
        }
        </div>

        
        <div className='justify-end'>
        <p className="text-sm text-[#540863] dark:text-[#540863]">
         Page <span className="font-semibold">{page}</span> of{' '}
          <span className="font-semibold">{totalPages}</span>
        </p>
        </div>
        
      </div>
    </div>
  )

 
}

export default Pagenation