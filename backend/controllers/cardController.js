const Card = require('../models/Card');
const List = require('../models/List');

// @desc    Create new card
exports.createCard = async (req, res) => {
    const { title, description, listId } = req.body;
    try {
        const list = await List.findById(listId).populate('board');
        if (!list || list.board.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const position = await Card.countDocuments({ list: listId });
        const card = await Card.create({
            title,
            description,
            list: listId,
            position
        });

        list.cards.push(card._id);
        await list.save();

        // Return card with listId for frontend compatibility
        const response = {
            ...card.toObject(),
            listId: card.list
        };

        res.status(201).json(response);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update card
exports.updateCard = async (req, res) => {
    const { title, description, listId } = req.body;
    try {
        const card = await Card.findById(req.params.id).populate({
            path: 'list',
            populate: { path: 'board' }
        });
        
        if (!card || card.list.board.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        // If moving to a different list
        if (listId && listId !== card.list._id.toString()) {
            const List = require('../models/List');
            const oldList = await List.findById(card.list._id);
            const newList = await List.findById(listId);

            if (!newList) {
                return res.status(404).json({ message: 'Target list not found' });
            }

            // Remove card from old list
            oldList.cards.pull(card._id);
            await oldList.save();

            // Add card to new list
            newList.cards.push(card._id);
            await newList.save();

            // Update card's list reference
            card.list = listId;
        }

        card.title = title || card.title;
        card.description = description || card.description;
        await card.save();

        // Return card with listId for frontend compatibility
        const response = {
            ...card.toObject(),
            listId: card.list
        };

        res.json(response);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};