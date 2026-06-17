import React from 'react'

const Samform = () => {
  return (
    <>
    <h1>Form Task</h1>
    <form>
        <label htmlFor="name">User Name :</label>
        <input type="text"id="name" name="name" />
        <br/>
        <label htmlFor="email">Email :</label>
        <input type="email" id="email" name="email"/>
        <br/>
        <label htmlFor="password" >Password :</label>
        <input type="password" id="password" name="password"/>
        <br/>
        <label htmlFor="password">Confirm Password:</label>
        <input type="password" id="password" name="password"/>
        <br/>
        <button type="submit">Submit</button>
        </form></>
  )
}

export default Samform