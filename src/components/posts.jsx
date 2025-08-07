import { getPost, deletePost } from '../Api/PostApi'
import { useEffect, useState } from 'react'
import  Form from './Form'

export const Posts = () => {
    const [posts, setPosts] = useState([])
    const [updatePostApi, setUpdatePostApi] = useState({})


    //get post
    const getPostData = async () => {
        const res = await getPost()
        // console.log(res.data);
        setPosts(res.data)

    }
    useEffect(() => {
        getPostData()
    }, [])

    //delete post
    const handlePostDelete = async (id) => {
        try {
            const res = await deletePost(id)

            if (res.status === 200) {
                const newUpdatePost = posts.filter((post) => {
                    return post.id !== id
                })
                console.log(newUpdatePost);

                setPosts(newUpdatePost)
            } else {
                console.log(`failed to delete post : `, res.status);
            }

        } catch (error) {
            console.log(`delet error: ${error}`);

        }

    }

    //update post
    const handleUpdatePost = (post) => {
        setUpdatePostApi(post)
        // console.log(id);
    }
    return (
        <>
            <section className='section-form'>
                <Form data = {posts} setData = {setPosts} updatePostApi = {updatePostApi} setUpdatePostApi = {setUpdatePostApi}/>
            </section>
            <section className='section-post'>
                <ol>
                    {
                        posts.map((post) => {
                            const { id, title, body } = post
                            return (
                                <li key={id}>
                                    <p>Title: {title}</p>
                                    <p>{body}</p>
                                    <button onClick={() => handleUpdatePost(post)}>Update</button>
                                    <button className='btn-delete' onClick={() => handlePostDelete(id)}>Delete</button>
                                </li>
                            )
                        })
                    }
                </ol>
            </section>
        </>
    )

}