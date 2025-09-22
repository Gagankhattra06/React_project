import React from 'react'

export default function UserData(props) {
  return (
    <div>
        <h2>UserData</h2>
        <h3>Name:{props.uname}</h3>
        <h3>Age:{props.age}</h3>
        <h3>Post:{props.post}</h3>
    </div>
  )
}
