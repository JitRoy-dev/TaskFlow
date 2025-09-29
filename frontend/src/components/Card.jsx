import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function Card({ card, isDragging = false }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging: isSortableDragging,
    } = useSortable({
        id: card._id,
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging || isSortableDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className={`bg-white p-3 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow ${
                isDragging ? 'rotate-3 shadow-lg' : ''
            }`}
        >
            <p className="text-sm text-gray-800">{card.title}</p>
            {card.description && (
                <p className="text-xs text-gray-600 mt-1">{card.description}</p>
            )}
            {card.dueDate && (
                <div className="mt-2">
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                        Due: {new Date(card.dueDate).toLocaleDateString()}
                    </span>
                </div>
            )}
        </div>
    );
}

export default Card;