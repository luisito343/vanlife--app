import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Vans from './pages/vans/Vans'
import VanDetail from './pages/vans/VanDetail'
import About from './pages/About'
import Login from './pages/Login'
import Layout from './components/Layout'
import HostLayout from './components/HostLayout'
import Dashboard from './pages/host/Dashboard'
import Reviews from './pages/host/Reviews'
import Income from './pages/host/Income'
import HostVans from './pages/host/HostVans'
import HostVansDetail from './pages/host/HostVanDetail'
import HostDetailLayout from './components/HostDetailLayout'
import HostVanpriceing from './pages/host/HostVanPriceing'
import HostVanPhotos from './pages/host/HostVanPhotos'
import NotFound from './components/NotFound'
import AuthRequired from './components/AuthRequired'
function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="vans">
            <Route index element={<Vans />} />
            <Route path=":id" element={<VanDetail />} />
          </Route>
          <Route path="login" element={<Login />} />

          <Route element={<AuthRequired />}>
            <Route path="host" element={<HostLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="reviews" element={<Reviews />} />
              <Route path="income" element={<Income />} />
              <Route path='vans' element={<HostVans />} />
              <Route path="vans/:id" element={<HostDetailLayout />}>
                <Route index element={<HostVansDetail />} />
                <Route path="details" element={<HostVansDetail />} />
                <Route path="pricing" element={<HostVanpriceing />} />
                <Route path="photos" element={<HostVanPhotos />} />
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
