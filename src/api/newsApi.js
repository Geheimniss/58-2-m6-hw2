import axios from 'axios';

const LIMIT = 5;

export const fetchNews = async (page) => {
    const skip = (Number(page) - 1) * LIMIT;
    const res = await axios.get(`https://dummyjson.com/posts?limit=${LIMIT}&skip=${skip}`);
    return {
        posts: res.data.posts,
        total: res.data.total,
        currentPage: Number(page)
    };
};

export const fetchSingleNews = async (id) => {
    const [postRes, commentsRes] = await Promise.all([
        axios.get(`https://dummyjson.com/posts/${id}`),
        axios.get(`https://dummyjson.com/posts/${id}/comments`)
    ]);

    return {
        post: postRes.data,
        comments: commentsRes.data.comments
    };
};