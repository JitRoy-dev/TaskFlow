const Board = require('../models/Board');
const List = require('../models/List');

// @desc    Get all boards for user
exports.getBoards = async (req, res) => {
    try {
        const boards = await Board.find({ user: req.user.id }).populate('lists');
        res.json(boards);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create new board
exports.createBoard = async (req, res) => {
    const { name } = req.body;
    try {
        const board = await Board.create({
            name,
            user: req.user.id,
            lists: []
        });
        res.status(201).json(board);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get single board
exports.getBoard = async (req, res) => {
    try {
        const board = await Board.findById(req.params.id)
            .populate('lists');
        
        if (!board) {
            return res.status(404).json({ message: 'Board not found' });
        }
        
        if (board.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        // Get all cards for this board
        const Card = require('../models/Card');
        const cards = await Card.find({
            list: { $in: board.lists.map(list => list._id) }
        });

        // Format response to include both lists and cards separately
        const response = {
            ...board.toObject(),
            cards: cards.map(card => ({
                ...card.toObject(),
                listId: card.list
            }))
        };
        
        res.json(response);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};