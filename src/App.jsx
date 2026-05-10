import { useState } from 'react'
import * as bootstrap from 'bootstrap'
import '@fontsource/space-mono';
import '@fontsource/dm-serif-display';


const initialFormData = {
  authorName: '',
  articleTitle: '',
  articleContent: '',
  available: false

}

function App() {
  const [fornData, setFormData] = useState(initialFormData)


  return (
    <>
      <h1 className='m-3 text-center'>Blog articles</h1>
      <form action="/action_page.php" className='m-3'>
        <div class="mb-3 mt-3">
          <label for="email" class="form-label">Author:</label>
          <input type="email" class="form-control" id="email" placeholder="Enter author" name="email" />
        </div>
        <div class="mb-3">
          <label for="pwd" class="form-label">Title:</label>
          <input type="password" class="form-control" id="pwd" placeholder="Enter title" name="pswd" />
        </div>
        <textarea class="form-control" rows="5" id="comment" name="text" placeholder='content'></textarea>
        <div class="form-check mb-3">
          <label class="form-check-label">
            <input class="form-check-input" type="checkbox" name="remember" />Public
          </label>
        </div>
        <button type="submit" class="btn btn-primary">Submit</button>
      </form>
    </>
  )
}

export default App
