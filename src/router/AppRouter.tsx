import { Navigate, Route, Routes } from "react-router"
import { BookingsPage, DashboardPage, LoginPage } from "../pages"


export const AppRouter = () => {
  return (
    <Routes>
        <Route path="/login" element = {<LoginPage /> } />
        <Route path="/dashboard" element = {<DashboardPage /> } />
        <Route path="/bookings" element = {<BookingsPage /> } />

        <Route path="/*" element = {<Navigate to = '/login' /> } />

    </Routes>
  )
}
