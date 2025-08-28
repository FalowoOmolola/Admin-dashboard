import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import './App.css'
import React from 'react'; 
import DashBoard from './Pages/DashBoard'
import AdminLayout from './Layout/AdminLayout'
import DoctorsPage from './Pages/DoctorsPage'
import PatientsPage from './Pages/PatientsPage'
import Staffs from './Pages/StaffsPage'
// import AddForm from './Components/AddForm'
// import AddForm from './Components/AddForm';
import AddDoctors from './Components/AddDoctors';
import AddPatients from './Components/AddPatients';
import AddStaffs from './Components/AddStaffs';
import Appointments from './Pages/AppointmentPage';
import AddAppointments from './Components/AddAppointments';


function App() {
  

  return (
    <>
    
     <AdminLayout>
        <Routes>
          <Route index element={<DashBoard />} />
          <Route path='/doctors' element={<DoctorsPage />} />
          <Route path='/staffs' element={<Staffs/>} />
          <Route path='/addDoctors' element={<AddDoctors />} />
          <Route path='/addStaffs' element={<AddStaffs />} />
          <Route path='/addPatients' element={<AddPatients />} />
          <Route path='/addAppointments' element={<AddAppointments />} />
          <Route path='/dashboard' element={<DashBoard />}/>
          <Route path='/patients' element={<PatientsPage />} />
          <Route path='/appointments' element={<Appointments />} />
        </Routes>
      </AdminLayout>
    </> 
  )
}

export default App
