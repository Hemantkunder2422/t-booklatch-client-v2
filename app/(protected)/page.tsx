import { getCurrentUser } from '@/lib/server/session'

const DashbboardPage = async () => {
    const user = await getCurrentUser();
    console.log(user)
    return (
        <div>DashbboardPage</div>
    )
}

export default DashbboardPage