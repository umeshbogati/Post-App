import { useState, useEffect } from "react";
import './Post.css'

type Post = {
    userId: number;
    id: number;
    title: string;
    body: string;
};
const PostApp = () => {
    const[posts, setPosts] = useState<Post[]>([]);
    const[loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch (
                "https://jsonplaceholder.typicode.com/posts"
            ); 
            const data = await response.json();
            setPosts(data)

            } catch (error) {
                console.log("error is Fetching.");
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return (
        <div>
            <h2>Posts</h2>
            {loading && <p>Loading posts...</p>}
            {!loading && (
                <ul className="post__list">
                    {posts.map((post) =>(
                        <li key={post.id} className="post">
                              <h3>{post.title}</h3>
                              <p>{post.body}</p>
                              {/* <hr/> */}
                        </li>
                      
                    ))}
                </ul>
            )}
        </div>
    );
};

export default PostApp;