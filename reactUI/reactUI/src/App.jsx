// import Section1 from './assets/components/section1/Section1.jsx'
// import Section2 from './assets/components/section2/Section2.jsx'
// import Counter from './components/Counter.jsx'
// import Forms from './components/Forms.jsx'
import { UserProvider } from './components/Contexts/UserContext.jsx'
import Parent from './components/Parent.jsx'
import { useState } from 'react'
import InterviewPanel from './components/InterviewPanel.jsx'
function App() {

  // const [user] = useState({name:'Rahul', age:29, address:'Pune'});


  // const users = [
  //   {img:'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
  //   intro:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam odio dignissimos voluptas non reprehenderit corporis cumque ex nam perspiciatis at.',
  //   color:'royalblue',
  //   tag:'Satisfied'},

  //   {img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
  //   color:'orange',
  //   intro:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam odio dignissimos voluptas non reprehenderit corporis cumque ex nam perspiciatis at.',
  //   tag:'Undersarved'},

  //   {img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //   color:'lightgreen',
  //   intro:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam odio dignissimos voluptas non reprehenderit corporis cumque ex nam perspiciatis at.',
  //   tag:'Underbanked'},

  //   {img:'https://images.unsplash.com/photo-1587614298171-a223667e51c2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //   color:'lightblue',
  //   intro:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam odio dignissimos voluptas non reprehenderit corporis cumque ex nam perspiciatis at.',
  //   tag:'Underware'},

  //   {img:'https://plus.unsplash.com/premium_photo-1661638035712-84663277ea00?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  //   color:'pink',
  //   intro:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam odio dignissimos voluptas non reprehenderit corporis cumque ex nam perspiciatis at.',
  //   tag:'Average'},
  // ]
  return (
    <>
      {/* <Section1 users={users}/>
      <Section2 /> */}
      {/* <Counter /> */}
      {/* <Forms /> */}


      {/* props drilling example ->  App -> Parent -> Child -> Grandchild */}
      {/* <UserProvider>
        <Parent />
      </UserProvider> */}
      <InterviewPanel />
    </>
  )
}

export default App
