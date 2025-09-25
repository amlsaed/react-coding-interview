import React, { useState } from 'react'
import type { AccordionProps } from '../interfaces/AccordionProps'

 
function Accordion({items,allowOpenMultipleItems= false}:AccordionProps) {
    const [activeIndex,setActiveIndex] = useState<number[]>([])
    const handleActiveIndex =(index : number)=>{
        if(allowOpenMultipleItems){
            setActiveIndex((prev)=>prev.includes(index)?prev.filter((i)=>i!==index):[...prev,index])
        }
        else{
            setActiveIndex((prev)=> prev.includes(index)? []:[index])
      }
    }
  return (
    <ul>
        {
            items.map(({id,title,content},index)=>{
               const isActive = activeIndex.includes(index)
                return(

                    <li key={id}>
                        <button aria-expanded={isActive} aria-controls={`content-${id}`} onClick={()=>{handleActiveIndex(index)}}> 
                            {title}
                        </button>
                        {isActive&&<div id= {`content-${id}`} role='region' aria-labelledby=''>
                            {content}
                        </div>}
                    </li>

                )
                
            })
        }
    </ul>
  )
}

export default Accordion