import { Suspense } from "react"

const Page = ({ params }: PageProps<"/invite/[token]">) => {
    return (
        <Suspense fallback={<p>Loading....</p>}>
            <InviteDetails params={params} />
        </Suspense>
    )
}

const InviteDetails = async ({ params }: { params: Promise<{ token: string }> }) => {
    const { token } = await params
    return (
        <div>IviteToken:{token}</div>
    )
}



export default Page