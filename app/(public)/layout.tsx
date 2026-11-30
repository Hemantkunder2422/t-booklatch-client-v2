import React from 'react'

const PublicLayout = ({ children }: LayoutProps<"/">) => {
    return (
        <div className='h-screen bg-blue-300'>
            {children}
        </div>
    )
}

export default PublicLayout
