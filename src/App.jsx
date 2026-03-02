import { useState } from 'react'
import './index.css'

import UseState from './pages/UseState.jsx';
import UseRef from './pages/UseRef';
import UseReducer from './pages/UseReducer.jsx';
import UseMemo from './pages/UseMemo.jsx';
import UseEffect from './pages/UseEffect.jsx';
import UseContext from './pages/UseContext.jsx';
import UseCallback from './pages/UseCallback.jsx';
import Home from './pages/Home.jsx';
import Layout from './layout/Layout.jsx';


import {BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)

  return (
 
    <div>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />} >
            <Route index path= '/' element={<Home />} />
            <Route path="home" element={<Home />} />
            <Route path="usestate" element={<UseState />} />
            <Route path="useref" element={<UseRef />} />
            <Route path="usereducer" element={<UseReducer />} />
            <Route path="usememo" element={<UseMemo />} />
            <Route path="useeffect" element={<UseEffect />} />
            <Route path="usecontext" element={<UseContext />} />
            <Route path="usecallback" element={<UseCallback />} />
            <Route path="home" element={<Home />} />
          </Route>
        </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App;
