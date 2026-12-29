import Header from './components/Header'
import Hero from './components/Hero'
import { Areas, Story, Brands, Contact } from './components/Sections'
export default function App() {
  return (<><Header /><main><Hero /><Areas /><Story /><Brands /><Contact /></main>
    <footer>© {new Date().getFullYear()} Carlos Alberto</footer></>)
}
