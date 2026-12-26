import { DashboardFooter } from "./components/DashboardFooter"
import { Navbar } from "./components/Navbar"
import { Dashboard } from "./pages/Dashboard"

export const App = () => {
  return <div className="min-h-screen w-full">
    <Navbar />
    <Dashboard />
    <DashboardFooter />
  </div>
}