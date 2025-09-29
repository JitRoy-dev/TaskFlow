import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBoard } from '../redux/boardSlice';
import Board from '../components/Board';

function BoardPage() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { currentBoard, isLoading } = useSelector((state) => state.boards);

    useEffect(() => {
        if (id) {
            dispatch(fetchBoard(id));
        }
    }, [dispatch, id]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (!currentBoard) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-gray-500">Board not found</div>
            </div>
        );
    }

    return (
        <div className="h-screen bg-blue-50">
            <div className="px-4 py-4">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">
                    {currentBoard.name}
                </h1>
                <Board board={currentBoard} />
            </div>
        </div>
    );
}

export default BoardPage;