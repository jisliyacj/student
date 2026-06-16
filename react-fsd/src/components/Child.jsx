import React from 'react'

const Child = ({name,dept,year,sgpa,rank}) => {
  return (
    <>
    <h1>Child comp</h1>
    <h2>Name:{name}</h2>
    <h2>Dept:{dept}</h2>
    <h2>Year:{year}</h2>
    <h2>SGPA:{sgpa}</h2>
    <h2>Rank:{rank}</h2>
    </>
  )
}

export default Child