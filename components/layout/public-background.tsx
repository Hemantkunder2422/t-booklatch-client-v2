"use client"

import { usePathname } from "next/navigation"
import type { Props } from "../../types/common"
import { FlickeringGrid } from "../ui/flickering-grid";
import { HexagonPattern } from "../ui/hexagon-pattern";


const PublicBackground = () => {
    const currentPath = usePathname().split("/")[1];
    console.log(currentPath)
    const getBackground = (path: string) => {
        switch (path) {
            case "login":
                return <FlickeringGrid
                    className="absolute inset-0 mask-[radial-gradient(ellipse_at_center,white,transparent_80%)] motion-reduce:hidden"
                    color="#38BDF8" // canvas can't read CSS variables; this is the cyan --info tone
                    squareSize={4}
                    gridGap={6}
                    maxOpacity={0.5}
                    flickerChance={0.1}
                />
            case "register":
                return <HexagonPattern className="absolute inset-0 mask-[radial-gradient(ellipse_at_center,white,transparent_80%)] motion-reduce:hidden" color="#38BDF8" gap={20} radius={50} x={-1} y={-1} />
            case "invite":
                return <p>Invite</p>
            default:
                return <p>Login</p>
        }
    }
    return (
        <>
            {getBackground(currentPath)}
        </>
    )
}


export default PublicBackground