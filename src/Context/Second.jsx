import React from 'react'
import Third from './Third'

export default function Second({name1}) {
  return (
    <div style={{padding:"20px",border:"2px solid #333"}}>
      <h2>Second Component---{name1}</h2>
      <Third name1={name1}/>
    </div>
  )
}
