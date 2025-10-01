import React from 'react'
import { Link } from 'react-router-dom'
import './Message.css'

const Message = () => {
  return (
    <>
        <div className = 'messagebox'>
            <div className = 'messagetext'>
                <h3>I may not be perfect, but my love for you is real, my heart is yours if you'll have it.</h3>
                <h2>Will you be my girlfriend?</h2>
                <Link to = 'tel:27818552670'>Respond</Link>
            </div>
        </div>
    </>
  )
}

export default Message