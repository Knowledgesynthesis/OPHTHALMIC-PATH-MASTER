import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Home } from '@/pages/Home'
import { NormalAnatomy } from '@/pages/NormalAnatomy'
import { SpecimenHandling } from '@/pages/SpecimenHandling'
import { Cornea } from '@/pages/Cornea'
import { Conjunctiva } from '@/pages/Conjunctiva'
import { Uvea } from '@/pages/Uvea'
import { Retina } from '@/pages/Retina'
import { Tumors } from '@/pages/Tumors'
import { Lens } from '@/pages/Lens'
import { OpticNerve } from '@/pages/OpticNerve'
import { Orbit } from '@/pages/Orbit'
import { Pediatric } from '@/pages/Pediatric'
import { IHCMolecular } from '@/pages/IHCMolecular'
import { Pitfalls } from '@/pages/Pitfalls'
import { Cases } from '@/pages/Cases'
import { Assessment } from '@/pages/Assessment'
import { Settings } from '@/pages/Settings'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="normal" element={<NormalAnatomy />} />
          <Route path="specimen" element={<SpecimenHandling />} />
          <Route path="cornea" element={<Cornea />} />
          <Route path="conjunctiva" element={<Conjunctiva />} />
          <Route path="uvea" element={<Uvea />} />
          <Route path="retina" element={<Retina />} />
          <Route path="tumors" element={<Tumors />} />
          <Route path="lens" element={<Lens />} />
          <Route path="optic-nerve" element={<OpticNerve />} />
          <Route path="orbit" element={<Orbit />} />
          <Route path="pediatric" element={<Pediatric />} />
          <Route path="ihc-molecular" element={<IHCMolecular />} />
          <Route path="pitfalls" element={<Pitfalls />} />
          <Route path="cases" element={<Cases />} />
          <Route path="assessment" element={<Assessment />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
