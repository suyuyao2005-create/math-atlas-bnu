"use client"
import {useEffect} from 'react'
export default function Home(){
 useEffect(()=>{
 if(document.getElementById('load-atlas'))return
 let k=document.createElement("script")
 k.src="/math/katex.min.js";k.id="load-atlas"
 k.onload=()=>{let a=document.createElement("script");a.src="/atlas.js";a.type="module";document.head.appendChild(a)}
 document.head.appendChild(k)
 },[])
 return <div id="atlas"><div style={{padding:"12vh 8%",color:"#18504c"}}>正在打开数学研习室…</div></div>
}
