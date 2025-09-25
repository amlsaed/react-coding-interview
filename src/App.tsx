
import './App.css'
import Accordion from './components/Accordion'
import ContactForm from './components/ContactFrorm'
import { PingProbe } from './components/PingProbe'
import type { AccordionItem } from './interfaces/AccordionItem'



const data : AccordionItem[] =[
  {
    id:'1',
    title:'title1',
    content:'content 1'
  },
   {
    id:'2',
    title:'title2',
    content:'content 2'
  },
   {
    id:'3',
    title:'title3',
    content:'content 3'
  }
]

function App() {

  return (
    <>
      <PingProbe/>
      <h3>Accordion without multiple open</h3>
      <Accordion items={data}/>

      <h3>Accordion with allowOpenMultipleItems</h3>
      <Accordion items={data} allowOpenMultipleItems/>

      <ContactForm />
    </>
  )
}

export default App
