import { useLoaderData, Link } from 'react-router-dom';
import s from './News.module.css';

const News = () => {
    const { posts, total, currentPage } = useLoaderData();
    const totalPages = Math.ceil(total / 5);

    // Функция для генерации списка старниц
    const getPaginationModel = () => {
        const delta = 2; // Сколько страниц показывать до и после текущей
        const range = [];
        const rangeWithDots = [];
        let l;

        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
                range.push(i);
            }
        }

        for (let i of range) {
            if (l) {
                if (i - l === 2) {
                    rangeWithDots.push(l + 1);
                } else if (i - l !== 1) {
                    rangeWithDots.push('...');
                }
            }
            rangeWithDots.push(i);
            l = i;
        }
        return rangeWithDots;
    };

    const paginationModel = getPaginationModel();

    return (
        <div className={s.container}>
            <h1>Новости</h1>
            <div className={s.list}>
                {posts.map(post => (
                    <div key={post.id} className={s.newsCard}>
                        <h3>{post.title}</h3>
                        <p>Автор ID: {post.userId} | Дата: 10.05.2026</p>
                        <Link title="Читать далее" to={`/news/${post.id}`}>Подробнее...</Link>
                    </div>
                ))}
            </div>
            <div className={s.pagination}>
                {/* Кнопка "Назад" */}
                <Link
                    to={`/news?page=${Math.max(1, currentPage - 1)}`}
                    className={s.pageLink}
                    style={{ visibility: currentPage === 1 ? 'hidden' : 'visible' }}
                >
                    «
                </Link>

                {paginationModel.map((page, index) => {
                    if (page === '...') {
                        return <span key={`dots-${index}`} className={s.dots}>...</span>;
                    }
                    return (
                        <Link
                            key={page}
                            to={`/news?page=${page}`}
                            className={currentPage === page ? s.activePage : s.pageLink}
                        >
                            {page}
                        </Link>
                    );
                })}

                {/* Кнопка "Вперед" */}
                <Link
                    to={`/news?page=${Math.min(totalPages, currentPage + 1)}`}
                    className={s.pageLink}
                    style={{ visibility: currentPage === totalPages ? 'hidden' : 'visible' }}
                >
                    »
                </Link>
            </div>
        </div>
    );
};

export default News;