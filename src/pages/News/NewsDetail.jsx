import { useLoaderData, useNavigate } from 'react-router-dom';
import s from './NewsDetail.module.css';

const NewsDetail = () => {
    const { post, comments } = useLoaderData();
    const navigate = useNavigate();

    return (
        <div className={s.detailContainer}>
            <button onClick={() => navigate(-1)}>← Назад</button>
            <h1>{post.title}</h1>
            <p className={s.body}>{post.body}</p>

            <section className={s.commentsSection}>
                <h3>Комментарии ({comments.length})</h3>
                {comments.map(comment => (
                    <div key={comment.id} className={s.comment}>
                        <strong>@{comment.user.username}:</strong>
                        <p>{comment.body}</p>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default NewsDetail;