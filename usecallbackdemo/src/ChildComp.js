import React, { memo } from 'react'

function ChildComp({ updateCount }) {
    console.log("Child rendering")
    return (
        <div>
            <button onClick={updateCount}>Update</button>
        </div>
    )
}

export default  memo(ChildComp)