import { getUser } from "@/actions/getUser"
import BottomBar from "./BottomBar"
import SideBar from "./SideBar"
import TopBar from "./TopBar"

const NavBarProviders = async ({ children }) => {
  const user = await getUser()
  return (
    <section className="h-screen w-screen flex">
      <SideBar />
      <div className="w-full h-full flex flex-col ">
        <main className="h-screen flex flex-col">
          <TopBar user={user} />
          {children}
        </main>
        <BottomBar />
      </div>
    </section>
  )
}

export default NavBarProviders
