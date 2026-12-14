import { Route, Routes } from 'react-router-dom'
import { DocumentMeta } from './components/DocumentMeta'
import { Layout } from './components/Layout'
import { DiagnosisPage } from './pages/DiagnosisPage'
import { HomePage } from './pages/HomePage'

function App() {
  return (
    <>
      <DocumentMeta />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="diagnosis" element={<DiagnosisPage />} />
          <Route
            path="*"
            element={
              <main className="section">
                <h1>ページが見つかりません</h1>
                <p>
                  <a href="/">トップへ戻る</a>
                </p>
              </main>
            }
          />
        </Route>
      </Routes>
    </>
  )
}

export default App
