import React, { useState } from 'react'

const EMPTY_VALUES = {
    title: "",
    author: "",
    content: ""
}

function PostForm({onSubmit, submitLabel}) {

    const [values, setValues] = useState(EMPTY_VALUES);
    const handleChange = (event) => {
        const {name, value} = event.target
        setValues((prevValues) => ({
            ...prevValues,
            [name] : value
        }))
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        const title = values.title.trim();
        const author = values.author.trim();
        const content = values.content.trim();

        onSubmit({
            title,
            author,
            content
        })
    }
  return (
    <form className='postForm' onSubmit={handleSubmit}>
        <input 
            name='title'
            value={values.title}
            onChange={handleChange}
            placeholder='제목을 입력하세요'
        />
        <input 
            name='author'
            value={values.author}
            onChange={handleChange}
            placeholder='작성자를 입력하세요'
        />
        <input 
            name='content'
            value={values.content}
            onChange={handleChange}
            placeholder='내용을 입력하세요'
        />
      <button type='submit'>
        {submitLabel}
      </button>
    </form>
  );
}

export default PostForm;