import List from './list.jsx';
import Article from './article.jsx';
import Header from "./header.jsx";
import './App.css';

function App() {
    return (
        <div>
            <Header />
            <div className="main-content">
                <List />
                <Article />
            </div>
        </div>
    );
}

export default App;
