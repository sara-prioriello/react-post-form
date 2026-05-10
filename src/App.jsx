import { useState } from 'react'
import * as bootstrap from 'bootstrap'
import '@fontsource/space-mono';
import '@fontsource/dm-serif-display';


const initialFormData = {
  authorName: '',
  articleTitle: '',
  articleContent: '',
  public: false

}




function App() {

  const [formData, setFormData] = useState(initialFormData)

  function handleformData(e) {

    const value =
      e.target.type === "checkbox" ?
        e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }
  return (
    <>
      <h1 className='m-3 text-center'>Blog articles</h1>
      <form action="/action_page.php" className='m-3'>
        <div className="mb-3 mt-3">
          <label className="form-label">Author:</label>
          <input type="text" className="form-control" id="authorName" placeholder="Enter author" name="authorName" value={formData.authorName} onChange={handleformData} />
        </div>
        <div className="mb-3">
          <label className="form-label">Title:</label>
          <input type="text" className="form-control" id="articleTitle" placeholder="Enter title" name="articleTitle" value={formData.articleTitle} onChange={handleformData} />
        </div>
        <textarea className="form-control" rows="5" id="articleContent" type="text" name="articleContent" placeholder='content' value={formData.articleContent} onChange={handleformData}></textarea>
        <div className="form-check mb-3">
          <label className="form-check-label">
            <input className="form-check-input" type="checkbox" name="public" checked={formData.public} onChange={handleformData} />Public
          </label>
        </div>
        <button type="submit" className="btn btn-primary" >Clear</button>
      </form>


      <div className="container">
        <div className="title-article">
          <h2>{formData.articleTitle}</h2>
        </div>
        <div className="name-author">
          <strong>{formData.authorName}</strong>
        </div>
        <div className="article-content">
          <p>{formData.articleContent}</p>
        </div>
        <div className="public"><p>{formData.public ? "Public" : "Bozza"}</p></div>
      </div>


    </>



  )
}

export default App
