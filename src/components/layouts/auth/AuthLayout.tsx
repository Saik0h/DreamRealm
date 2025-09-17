import { Outlet } from "react-router-dom"

const AuthLayout = () => {
    return (
        <main className="p-8 m-auto flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-purple-900 to-blue-900 text-white">
            <Outlet />
        </main>
    )
}

export default AuthLayout