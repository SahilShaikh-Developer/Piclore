import { Suspense, lazy } from "react"
import { BrowserRouter, Route, Routes } from "react-router"
import Login from "./features/auth/pages/Login"
import Register from "./features/auth/pages/Register"
import Feed from "./features/post/pages/Feed"
import CreatePost from "./features/post/components/CreatePost"
import ProtectedRoute from "./features/auth/components/ProtectedRoute"
import PublicOnlyRoute from "./features/auth/components/PublicOnlyRoute"
import AuthLayout from "./features/auth/components/AuthLayout"
import Profile from "./features/profile/pages/Profile"
import EditProfile from "./features/profile/pages/EditProfile"
import Search from "./features/search/pages/Search"
import AppShell from "./features/shell/components/AppShell"

const StyleguidePage = import.meta.env.DEV
    ? lazy(() => import("./design-system/styleguide/StyleguidePage"))
    : null

function AppRoutes() {
    return (
        <BrowserRouter>
        <Routes>
            <Route element={<ProtectedRoute><AppShell/></ProtectedRoute>}>
                <Route path="/" element={<Feed/>}/>
                <Route path="/profile/:username" element={<Profile/>}/>
                <Route path="/search" element={<Search/>}/>
                <Route path="create-post" element={<CreatePost/>}/>
                <Route path="/settings/profile" element={<EditProfile/>}/>
            </Route>
            <Route element={<PublicOnlyRoute><AuthLayout/></PublicOnlyRoute>}>
                <Route path="/login" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>
            </Route>
            {import.meta.env.DEV && StyleguidePage && (
                <Route
                    path="/styleguide"
                    element={
                        <Suspense fallback={null}>
                            <StyleguidePage/>
                        </Suspense>
                    }
                />
            )}
        </Routes>

        </BrowserRouter>
    )
}

export default AppRoutes