import { useLoaderData, useNavigation } from 'react-router-dom';
import s from './Products.module.css';

const Products = () => {
    const products = useLoaderData(); 
    const navigation = useNavigation();

    if (navigation.state === "loading") {
        return <h2>Загрузка товаров...</h2>;
    }

    return (
        <div className={s.container}>
            <h1>Каталог товаров</h1>
            <div className={s.list}>
                {products.map(item => (
                    <div key={item.id} className={s.card}>
                        <img src={item.thumbnail} alt={item.title} />
                        <div>
                            <h3>{item.title}</h3>
                            <p className={s.price}>{item.price} $</p>
                        </div>
                        <button className={s.buyBtn}>В корзину</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;