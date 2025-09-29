import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchBoards, createBoard } from '../redux/boardSlice';

function Dashboard() {
    const dispatch = useDispatch();
    const { boards, isLoading } = useSelector((state) => state.boards);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [boardName, setBoardName] = useState('');

    useEffect(() => {
        dispatch(fetchBoards());
    }, [dispatch]);

    const handleCreateBoard = (e) => {
        e.preventDefault();
        if (boardName.trim()) {
            dispatch(createBoard({ name: boardName }));
            setBoardName('');
            setShowCreateForm(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">My Boards</h1>
                <button
                    onClick={() => setShowCreateForm(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    Create New Board
                </button>
            </div>

            {showCreateForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-96">
                        <h2 className="text-xl font-bold mb-4">Create New Board</h2>
                        <form onSubmit={handleCreateBoard}>
                            <input
                                type="text"
                                placeholder="Board name"
                                value={boardName}
                                onChange={(e) => setBoardName(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                autoFocus
                            />
                            <div className="flex justify-end space-x-2">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateForm(false)}
                                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                                >
                                    Create
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {boards.map((board) => (
                    <Link
                        key={board._id}
                        to={`/board/${board._id}`}
                        className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
                    >
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {board.name}
                        </h3>
                        <p className="text-gray-600 text-sm">
                            Created {new Date(board.createdAt).toLocaleDateString()}
                        </p>
                    </Link>
                ))}
                
                {boards.length === 0 && (
                    <div className="col-span-full text-center py-12">
                        <div className="text-gray-400 text-lg mb-4">No boards yet</div>
                        <button
                            onClick={() => setShowCreateForm(true)}
                            className="text-blue-600 hover:text-blue-700 font-medium"
                        >
                            Create your first board
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;