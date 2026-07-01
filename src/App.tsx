import AdminInfo from "./components/AdminInfo"
import UserInfo from "./components/UserInfo"
import type {Info,AdminInfoList} from "./components/types"
const App = () => {
  const user: Info = {
    id:1,
    name:"John Doe",
    email:'john.doe@example.com'
  }

  const admin: AdminInfoList = {
    id:1,
    name:"Admin User",
    email:'admin@example.com'
    ,role:'admin',
    lastLogin:'2023-08-15T10:30:00Z'  
  }
  return (
    <div>
      <UserInfo user={user}/>
      <AdminInfo admin={admin}/>
    </div>
  )
}

export default App