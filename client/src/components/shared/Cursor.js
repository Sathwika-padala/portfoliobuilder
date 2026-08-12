import React,{useEffect,useRef} from 'react';
const Cursor=()=>{
  const dot=useRef(null),ring=useRef(null);
  useEffect(()=>{
    let mx=0,my=0,rx=0,ry=0;
    const move=e=>{mx=e.clientX;my=e.clientY;if(dot.current){dot.current.style.left=mx+'px';dot.current.style.top=my+'px';}};
    const anim=()=>{rx+=(mx-rx)*.12;ry+=(my-ry)*.12;if(ring.current){ring.current.style.left=rx+'px';ring.current.style.top=ry+'px';}requestAnimationFrame(anim);};
    window.addEventListener('mousemove',move);anim();
    return()=>window.removeEventListener('mousemove',move);
  },[]);
  return(<><div className="cur-dot" ref={dot}/><div className="cur-ring" ref={ring}/></>);
};
export default Cursor;
