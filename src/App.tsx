import { HashRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Match } from './pages/Match'
import { Catalog } from './pages/Catalog'
import { Learn } from './pages/Learn'
import { DemoPage } from './pages/DemoPage'
import { Compare } from './pages/Compare'
import { Managers } from './pages/Managers'
import { Journey } from './pages/Journey'
import { Sources } from './pages/Sources'
import { NotFound } from './pages/NotFound'
import { Path } from './pages/Path'

export function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/path" element={<Path />} />
          <Route path="/match" element={<Match />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/catalog/:id" element={<Catalog />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/demo/:id" element={<DemoPage />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/managers" element={<Managers />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
