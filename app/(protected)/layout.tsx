import React from 'react'

const PrivateLayout = ({ children }: LayoutProps<"/">) => {
    return (
        <div>{children}</div>
    )
}

export default PrivateLayout