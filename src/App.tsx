import { BrowserRouter, Route, Routes } from "react-router-dom"
import { lazy, Suspense } from "react"
import Home from "./pages/Home"
import AuthLayout from "./components/layouts/auth/AuthLayout"
import Layout from "./components/layouts/default/Layout"
import Loading from "./components/Loading"
import Login from "./pages/[auth]/Login"
import Register from "./pages/[auth]/Register"
import NotFound from "./pages/NotFound"

const Profile = lazy(() => import("./pages/Profile"))
const Feed = lazy(() => import("./pages/Feed"))

function App() {

  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="profile" element={<Profile />} />
            <Route path="feed" element={<Feed />} />
          </Route>
          <Route path="auth" element={<AuthLayout />}>
            <Route path="register" element={<Register />} />
            <Route path="login" element={<Login />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}


export default App
