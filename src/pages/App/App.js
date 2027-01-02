import './App.css';
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from '../HomePage/HomePage';
import Recordings from '../Recordings/Recordings';
import Layout from '../Layout/Layout';
import AboutUs from '../AboutUs/AboutUs';
import ContactUs from '../ContactUs/ContactUs';
import SignUp from '../SignUp/SignUp';
import Login from '../Login/Login';
import { useState, useEffect } from 'react';
import Dashboard from '../Dashboard/Dashboard';
import DashboardLayout from '../DashboardLayout/DashboardLayout';
import Behaviors from '../Behaviors/Behaviors'
import Graph from '../Graph/Graph';
import RecordingList from '../../components/RecordingList/RecordingList';
import DemoNotice from '../../components/DemoNotice/DemoNotice';
import { api } from '../../utils/apiWrapper';

export default function App() {

  const [user, setUser] = useState(api.getUser());
  const [behaviors, setBehaviors] = useState([]);
  const [getRecords, setGetRecords] = useState([]);
  const [error, setError] = useState('');
  const [check, setCheck] = useState('Checking value...')

  function handleSignUpOrLogin(){
    setUser(api.getUser());
  }

  function handleLogout(){
    api.logout()
    setUser(null);
  }

  async function showAllBehaviors(){
    try {
      const data = await api.getAllBehaviors();
      setBehaviors({...data.behaviors})
    }catch(err){
      setError(err.message);
      console.log(err, "dashboard page")
    }
}

  useEffect(() => {
    let isMounted = true;
    showAllBehaviors()
      .then(() => {
        if(isMounted) {
          setCheck("Done!")
        }
      });
      return () => {
        isMounted = false;
      }
  }, []);

  async function getAllRecords(){
    try{
      const data = await api.getAllRecordings();
      setGetRecords({...data.records})
    }catch(err){
      setError(err.message);
      console.log(err, 'dashboard page')
    }
  }

  useEffect(() => {
    let isMounted = true;
    getAllRecords()
    .then(() => {
      if(isMounted) {
        setCheck("Done!")
      }
    });
    return () => {
      isMounted = false;
    }
  }, [])

  if(user){
    return (
      <>
        <DemoNotice />
        <Routes>
          <Route path="/" element={<Layout handleLogout={handleLogout} user={user} />}>
            <Route index element={<HomePage />}/>
            <Route path='aboutus' element={<AboutUs />}/>
            <Route path="contactus" element={<ContactUs />}/>
            <Route path="recordings" element={<Recordings />}/>
            <Route path="signup" element={<SignUp handleSignUpOrLogin={handleSignUpOrLogin} />}/>
            <Route path="login" element={<Login handleSignUpOrLogin={handleSignUpOrLogin} />}/>
            <Route path='dashboard' element={<DashboardLayout user={user} />}>
              <Route index element={<Dashboard behaviors={behaviors} getRecords={getRecords} />}/>
              <Route path='behaviorform' element={<Behaviors onBehaviorAdded={showAllBehaviors} />}/>
              <Route path='behavior/:id' element={<Graph behaviors={behaviors} onRecordAdded={getAllRecords}/>}/>
              <Route path='behavior/:id/records' element={<RecordingList behaviors={behaviors} getRecords={getRecords}/>}/>
            </Route>
          </Route>
        </Routes>
      </>
    )
  }

  return (
    <>
      <DemoNotice />
      <Routes>
        <Route path="/" element={<Layout handleLogout={handleLogout} user={user} />}>
          <Route index element={<HomePage />}/>
          <Route path='aboutus' element={<AboutUs />}/>
          <Route path="contactus" element={<ContactUs />}/>
          <Route path="recordings" element={<Recordings />}/>
          <Route path="signup" element={<SignUp handleSignUpOrLogin={handleSignUpOrLogin} />}/>
          <Route path="login" element={<Login handleSignUpOrLogin={handleSignUpOrLogin} />}/>
          <Route path="dashboard/*" element={<Navigate to="/login" replace />}/>
        </Route>
      </Routes>
    </>
  );
}
