
import NavBarProviders from "@/components/nav_bar/NavBarProviders"

const layout = ({ children }) => {
  return (
    <NavBarProviders>
      {children}
    </NavBarProviders >
  )
}

export default layout
