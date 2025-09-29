import { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import {
    SortableContext,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import Card from './Card';

function List({ list, cards, onAddCard }) {
    const [showAddCard, setShowAddCard] = useState(false);
    const [cardTitle, setCardTitle] = useState('');

    const { setNodeRef } = useDroppable({
        id: list._id,
    });

    const handleAddCard = (e) => {
        e.preventDefault();
        if (cardTitle.trim()) {
            onAddCard(list._id, cardTitle);
            setCardTitle('');
            setShowAddCard(false);
        }
    };

    return (
        <div className="min-w-80 bg-gray-100 rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-gray-800">{list.title}</h3>
                <span className="text-sm text-gray-500">{cards.length}</span>
            </div>

            <div ref={setNodeRef} className="space-y-2 min-h-2">
                <SortableContext items={cards.map(c => c._id)} strategy={verticalListSortingStrategy}>
                    {cards.map((card) => (
                        <Card key={card._id} card={card} />
                    ))}
                </SortableContext>
            </div>

            {showAddCard ? (
                <form onSubmit={handleAddCard} className="mt-2 space-y-2">
                    <textarea
                        placeholder="Enter a title for this card..."
                        value={cardTitle}
                        onChange={(e) => setCardTitle(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows="3"
                        autoFocus
                    />
                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                        >
                            Add Card
                        </button>
                        <button
                            type="button"
                            onClick={() => setShowAddCard(false)}
                            className="text-gray-600 px-3 py-1 rounded hover:bg-gray-200"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            ) : (
                <button
                    onClick={() => setShowAddCard(true)}
                    className="w-full text-left text-gray-600 hover:bg-gray-200 p-2 rounded mt-2"
                >
                    + Add a card
                </button>
            )}
        </div>
    );
}

export default List;