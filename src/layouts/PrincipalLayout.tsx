import Header from "../sections/Header"
import Footer from "../sections/Footer"
import { Outlet } from "react-router"

const PrincipalLayout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default PrincipalLayout