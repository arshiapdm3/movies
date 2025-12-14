import { useState, useEffect } from "react";

function List() {
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);

    useEffect(() => {
        fetch(`https://moviesapi.ir/api/v1/movies?page=${page}`)
            .then(res => res.json())
            .then(json => setData(json.data))
            .catch(err => console.error(err));
    }, [page]);

    return (
        <div className="list-container">
            <div className="list-grid">
                {data.map(movie => (
                    <div className="list-item" key={movie.id}>
                        <h4>{movie.title}</h4>
                        <img src={movie.poster} alt={movie.title} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default List;
