import { useState } from 'react'
import FeedbackForm from './components/FeedbackForm.jsx'
import ImageSlideshow from './components/ImageSlideshow.jsx'
import TodoList from './components/TodoList.jsx'

function App() {

  return (
    <div className='space-y-10"'>
      <FeedbackForm/>
      <hr class="border-t-4 border-black my-4" />
      <ImageSlideshow/>
      <hr class="border-t-4 border-black my-4" />
      <TodoList/>
    </div>
  )
}

export default App
