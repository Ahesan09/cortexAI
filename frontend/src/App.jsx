import  { useEffect } from 'react'
import Home from './pages/Home'
import getCurrentUser from './features/getCurrentUser'
import { useDispatch } from 'react-redux'
import { setUserdata } from './redux/userSlice'

function App() {

const dispatch=useDispatch()
useEffect(() => {
    const getUser = async () => {
        try {
            const data = await getCurrentUser()
            dispatch(setUserdata(data || null))
        } catch (error) {
            dispatch(setUserdata(null))
        }
    }
    getUser()
}, [dispatch])

  return (
   <>
   <Home/>
   </>
  )
}

export default App
