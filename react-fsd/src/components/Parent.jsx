import React from 'react'
import Child from './Child'

const Parent = () => {
  return (
    <>
    <h1>Parent comp</h1>
    <Child name="Kishore" dept="CSE" year="Fourth Year" sgpa="9.86" rank="Fifth Rank"></Child>
    </>
  )
}

export default Parent