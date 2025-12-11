import React from 'react'
import Header from './components/Header'
import Blogs from './components/Blogs'
import Pagination from './components/Pagination'
import {useContext,useEffect} from "react";
import { AppContext } from './Context/AppContext';

export default function App(){
  const {fetchBlogPosts} = useContext(AppContext);
  
  useEffect(()=>{
    fetchBlogPosts();
  },[]);

  return (
    <div className="min-h-screen bg-[#FFD3D5] dark:bg-[#FFD3D5] text-[#FFD3D5] dark:text-[#FFD3D5] transition-colors">
      <Header/>
       <main className="py-6">
        <Blogs />
        
        <Pagination />
      </main> 
    </div>
  )
}

