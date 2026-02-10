import React from 'react'
import Navbar from "./components/Navbar";
import Footer from './components/Footer';
import Home from './pages/Home';
import Movies from "./pages/Movies"
import MoviesDetails from "./pages/MoviesDetails";
import MyBookings from "./pages/MyBookings";
import Favourite from "./pages/Favourite";
import {Routes , Route, useLocation} from "react-router-dom";
import {Toaster} from "react-hot-toast";
import Layout from './pages/Admin/Layout';
import Dashboard from './pages/Admin/Dashboard';
import AddShows from './pages/Admin/AddShows';
import ListShows from './pages/Admin/ListShows';
const App = () => {
  const isAdminRoute = useLocation().pathname.startsWith("/admin");
  return (
    <>
    <Toaster/>
     {!isAdminRoute && <Navbar/>}
      <Routes>
        <Route path= "/" element = {<Home/>}/>
        <Route path= "/movies" element = {<Movies/>}/>
        <Route path= "/movies/:id" element = {<MoviesDetails/>}/>
        <Route path= "/my-bookings" element = {<MyBookings/>}/>
        <Route path='/favourite' element= {<Favourite/>}/>
        <Route path='/admin/*' element= {<Layout/>}>
           <Route index element= {<Dashboard/>}/>
             <Route path='add-shows' element= {<AddShows/>}/>
             <Route path='list-shows' element= {<ListShows/>}/>
             {/* <Route path='list-bookings' element= {<ListBookings?>}/> */}
        </Route>
      
      </Routes>
      {!isAdminRoute && <Footer/>}
    </>
  )
}

export default App
