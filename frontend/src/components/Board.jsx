import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import {
    DndContext,
    DragOverlay,
    PointerSensor,
    useSensor,
    useSensors,
    closestCorners,
} from '@dnd-kit/core';
import {
    SortableContext,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import List from './List';
import Card from './Card';
import { createList, createCard, updateCard } from '../redux/boardSlice';

function Board({ board }) {
    const dispatch = useDispatch();
    const [activeCard, setActiveCard] = useState(null);
    const [showAddList, setShowAddList] = useState(false);
    const [listTitle, setListTitle] = useState('');

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    );

    const lists = board?.lists || [];
    const cards = board?.cards || [];

    const handleDragStart = (event) => {
        const { active } = event;
        const card = cards.find(c => c._id === active.id);
        setActiveCard(card);
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;
        setActiveCard(null);

        if (!over) return;

        const activeCard = cards.find(c => c._id === active.id);
        const overList = lists.find(l => l._id === over.id) || 
                        lists.find(l => l.cards?.includes(over.id));

        if (activeCard && overList && activeCard.listId !== overList._id) {
            dispatch(updateCard({
                id: activeCard._id,
                updates: { listId: overList._id }
            }));
        }
    };

    const handleAddList = (e) => {
        e.preventDefault();
        if (listTitle.trim()) {
            dispatch(createList({
                boardId: board._id,
                title: listTitle
            }));
            setListTitle('');
            setShowAddList(false);
        }
    };

    const handleAddCard = (listId, title) => {
        dispatch(createCard({
            listId,
            title,
            boardId: board._id
        }));
    };

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className="flex gap-6 overflow-x-auto pb-6 h-full">
                <SortableContext items={lists.map(l => l._id)} strategy={verticalListSortingStrategy}>
                    {lists.map((list) => (
                        <List
                            key={list._id}
                            list={list}
                            cards={cards.filter(card => card.listId === list._id)}
                            onAddCard={handleAddCard}
                        />
                    ))}
                </SortableContext>

                <div className="min-w-80 bg-gray-100 rounded-lg p-4">
                    {showAddList ? (
                        <form onSubmit={handleAddList} className="space-y-2">
                            <input
                                type="text"
                                placeholder="Enter list title..."
                                value={listTitle}
                                onChange={(e) => setListTitle(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                autoFocus
                            />
                            <div className="flex gap-2">
                                <button
                                    type="submit"
                                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                                >
                                    Add List
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowAddList(false)}
                                    className="text-gray-600 px-3 py-1 rounded hover:bg-gray-200"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    ) : (
                        <button
                            onClick={() => setShowAddList(true)}
                            className="w-full text-left text-gray-600 hover:bg-gray-200 p-2 rounded"
                        >
                            + Add another list
                        </button>
                    )}
                </div>
            </div>

            <DragOverlay>
                {activeCard ? <Card card={activeCard} isDragging /> : null}
            </DragOverlay>
        </DndContext>
    );
}

export default Board;