import React from 'react'

const PublicLayout = ({ children }: LayoutProps<"/">) => {
    return (
        <div>
            <h1>from layout</h1>
            {children}
        </div>
    )
}

export default PublicLayout