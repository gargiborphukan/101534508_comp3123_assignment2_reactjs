import { Outlet } from "react-router-dom"


const Layout = () => {
  return (
    <div className="flex min-h-screen bg-linear-to-br from-slate-50 
    via-white to-indigo-300">
      <p></p>
      <main className="flex-1 overflow-auto">
        <div className="p-4 pt-16 sm:p-6 sm:pt-6 lg:p-8
        max-w-400 mx-auto">
          <Outlet/>
        </div>
      </main>
    </div>
  )
}

export default Layout