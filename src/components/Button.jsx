import React from 'react'
import './Button.css'

function Button({ id, text, action }) {
    const handleClick = (e) => {
        action(e)
    }
    return (
        <button id={id} onClick={action}>{text}</button>
    )
}

export default Button