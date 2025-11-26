import './App.css'
import { Courses } from './components/Courses'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <h1>Hello, World!</h1>
        <Courses />
      </QueryClientProvider>
    </>
  )
}

export default App
