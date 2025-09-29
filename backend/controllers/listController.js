const List = require('../models/List');
const Board = require('../models/Board');

// @desc    Create new list
exports.createList = async (req, res) => {
    const { title, boardId } = req.body;
    try {
        const board = await Board.findById(boardId);
        if (!board || board.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const position = await List.countDocuments({ board: boardId });
        const list = await List.create({
            title,
            board: boardId,
            position,
            cards: []
        });

        board.lists.push(list._id);
        await board.save();

        res.status(201).json(list);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update list
exports.updateList = async (req, res) => {
    const { title } = req.body;
    try {
        const list = await List.findById(req.params.id).populate('board');
        if (!list || list.board.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        list.title = title || list.title;
        await list.save();

        res.json(list);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};