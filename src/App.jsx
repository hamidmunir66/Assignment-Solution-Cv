import React from 'react'
import "./App.css"
import Header from './components/Header'
import Summary from './components/Summary'
import Skills from './components/Skills'
import WorkExperience from './components/WorkExperience'
import Education from './components/Education'
import Certificate from './components/Certificate'
import Links from './components/Links'

const App = () => {
  return (
    <div className='container'>
      <Header />
      <hr />
      <Summary />
      <hr />
      <Skills/>
      <hr />
      <WorkExperience/>
      <hr />
      <Education/>
      <hr />
      <Certificate/>
      <hr />
      <Links/>
    </div>
  )
}

export default App
