export function FilterBar({ filter, setFilter, activeCount, onClearCompleted }) {
    return (
        <div className="filter-bar">
            <span className="items-left">{activeCount} items left</span>

            <div className="filter-group">
                <button
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    All
                </button>
                <button
                    className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                    onClick={() => setFilter('active')}
                >
                    Active
                </button>
                <button
                    className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                    onClick={() => setFilter('completed')}
                >
                    Completed
                </button>
            </div>

            <button className="clear-btn" onClick={onClearCompleted}>
                Clear Completed
            </button>
        </div>
    );
}
