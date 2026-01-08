import { Routes, Route, Navigate } from 'react-router-dom'
import { ReactFlowProvider } from '@xyflow/react'
import Layout from './components/Layout/Layout'
import Editor from './pages/Editor'
import Gallery from './pages/Gallery'
import Workflows from './pages/Workflows'

function App() {
    return (
        <ReactFlowProvider>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Navigate to="/editor" replace />} />
                    <Route path="editor" element={<Editor />} />
                    <Route path="gallery" element={<Gallery />} />
                    <Route path="workflows" element={<Workflows />} />
                </Route>
            </Routes>
        </ReactFlowProvider>
    )
}

export default App
