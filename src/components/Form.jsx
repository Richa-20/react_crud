import React from 'react'
import { useState, useEffect } from 'react'
import {addPost, updatePost} from '../Api/PostApi'
const Form = ({data , setData, updatePostApi,  setUpdatePostApi}) => {
const [addData, setAddData] = useState({
    title:"",
    body:""
})

//get the updated data and add into input field
useEffect(() => {
    updatePostApi && setAddData({
        title:updatePostApi.title || "",
        body:updatePostApi.body || ""
    })
}, [updatePostApi])

const handleInputChange = (e) => {
    const {name, value} = e.target
    setAddData((prevData) => {
      return{
        ...prevData,
        [name]: value
      }
        
    })
}

let isEmpty = Object.keys(updatePostApi).length === 0

const addPostData = async () => {
    const res = await addPost(addData)
    if(res.status === 201){
        setData([...data, res.data])
        setAddData({title:"", body:""})
    }

}

//updatepost data
const  updatePostData = async () => {
   try {
    const res = await updatePost(updatePostApi.id, addData)
   if(res.status === 200){
    setData((prevData) => {
       return prevData.map((post) => {
           return post.id === res.data.id ? res.data : post
       })
   })
   setAddData({title:"", body:""})
   setUpdatePostApi({})
   }
   } catch (error) {
    console.log(`update  post error`, error);
    
   }
   
}
const handleFormSubmit = (e) => {
    e.preventDefault()
    const action = e.nativeEvent.submitter.value 
    if(action === "Add") {
        addPostData() 
  }
  else if(action === "Edit") {
     updatePostData(addData)
    
  }
    
}
    return (
        <>
           <form onSubmit={handleFormSubmit}>
            <div>
                <label htmlFor="">title</label>
                <input type="text"
                    autoComplete='off'
                    placeholder='add title'
                    id='title'
                    name='title'
                    value={addData.title}
                    onChange={handleInputChange}
                />
            </div>
            <div>
                <label htmlFor="">body</label>
                <input type="text"
                    autoComplete='off'
                    placeholder='add post'
                    id='body'
                    name='body'
                    value={addData.body}
                    onChange={handleInputChange}

                />
            </div>
            <button type='submit' value={isEmpty ? "Add" : "Edit"}>
                
                {isEmpty ? "Add" : "Edit"}
                </button>
           </form>
        </>
    )
}

export default Form
