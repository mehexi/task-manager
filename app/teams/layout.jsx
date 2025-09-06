import NavBarProviders from "@/components/nav_bar/NavBarProviders"

const TeamsLayout = ({ children }) => {
  return (
    <NavBarProviders>
      {children}
    </NavBarProviders >
  )
}

export default TeamsLayout 
