import { useState } from "react"

import axios from 'axios';


type Feedback = 'one' | 'two' | 'three' | 'four' | 'five';
interface FormBody {
    name:string;
    email:string;
    message:string;
    feedback:Feedback;
}
function ContactForm() {
    const [nameVlaue,setNameValue] = useState<string>('')
    const [emailVlaue,setEmailValue] = useState<string>('')
    const [msgVlaue,setMsgValue] = useState<string>('')
    const [feedbackValue,setFeedbackValue] = useState<Feedback>('one')
    const [submitting,setSubmitting] = useState<boolean>(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) =>{

        e.preventDefault();

        if(nameVlaue.trim() === '' || emailVlaue.trim() === '' || msgVlaue.trim() === ''){
            alert("Please fill all the fields")
            return;
        }
        
        const payload : FormBody ={
            name:nameVlaue,
            email:emailVlaue,
            message:msgVlaue,
            feedback:feedbackValue as Feedback
        }

        try{
            setSubmitting(true)
            await axios.post('https://jsonplaceholder.typicode.com/todos', payload)
            setNameValue('')
            setEmailValue('')
            setMsgValue('')
            setFeedbackValue('one')
          }catch(err){
            console.log(err);
        }finally{
          setSubmitting(false)
          console.log("first request completed");
        }
    }

  return (
    <form className="contact-form" onSubmit={(e)=>handleSubmit(e)}>
      <label htmlFor="name">Name:</label>
      <input type="text" id="name" name="name" required  onChange={(e)=>setNameValue(e.target.value)} value={nameVlaue}/>

      <label htmlFor="email">Email:</label>
      <input type="email" id="email" name="email" required  onChange={(e)=>setEmailValue(e.target.value)} value={emailVlaue}/>

      <label htmlFor="message">Message:</label>
      <textarea id="message" name="message" required onChange={(e)=>setMsgValue(e.target.value)} value={msgVlaue}></textarea>

      <label htmlFor='feedback'>Feedback</label>
        <select id='feedback' name='feedback' onChange={(e)=>setFeedbackValue(e.target.value as Feedback)} value={feedbackValue}>
            <option value='one'>one</option>
            <option value='two'>Two</option>
            <option value='three'>Three</option>
            <option value='four'>Four</option>
            <option value='five'>Five</option>
        </select>
      <button type="submit" disabled={submitting}> {submitting?"Submitting...":"Send"}</button>
    </form>
  )
}

export default ContactForm