import React, { useContext } from 'react'
import { AppContext } from '../Context/AppContext';
import Spinner from './Spinner';

const Blogs = () => {
    // consume
    const {posts,loading} = useContext(AppContext);
  return (
    <div className="w-11/12 max-w-3xl mx-auto my-10 flex flex-col gap-10">
        {
        loading?

        (
        <div className="flex justify-center items-center min-h-[200px]">
            <Spinner/>
         </div>   
            ):

        (
            posts.length===0 ?
            (<div className="flex justify-center items-center min-h-[200px]">
                <p className="text-lg font-semibold text-slate-600">
                    No Post Found
                </p>
            </div>):
            (posts.map((post)=>(
                <div  className="bg-white dark:bg-[#92487A] border border-[#92487A]
                dark:border-slate-700 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                key={post.id}>
                    <p className="font-bold text-xl mb-2 text-[white] dark:text-[white]">{post.title}</p>

                    <p className="text-sm text-[#540863] mb-1">
                        By <span className="font-medium text-[#540863] dark:text-[#540863]">
                            {post.author}
                            </span>
                       {' '}on{' '} 
                       <span className="font-medium text-indigo-600 dark:text-[#540863]">
                        {post.category}</span>
                    </p>

                    <p className="text-xs text-[#540863] mb-3">Posted on {post.date}</p>

                    <p className="text-[white] dark:text[white] leading-relaxed mb-4">{post.content}</p>
                    
                    <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag,index)=>{
                            return <span key={index} 
                            className="text-xs bg-slate-100 dark:bg-[#FFD3D5] text-[#540863] dark:text-[#540863] px-2 py-1 rounded-full">
                                {`#${tag}`}
                                </span>
                        })}
                        </div>
                </div>
            )))

        )
        }
    </div>
  )
}

export default Blogs