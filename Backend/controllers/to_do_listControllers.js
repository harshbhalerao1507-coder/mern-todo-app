const Todo = require('../models/todoModels');



/*
 * @desc    Get all todos
 * @route   GET /api/todo
 * @access  Public
 */
exports.getTodos = async (req, res) => {

    try {

        const todos = await Todo.find({}).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            todos: todos
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};



/*
 * @desc    Create a new todo
 * @route   POST /api/todo
 * @access  Public
 */
exports.createTodos = async (req, res) => {

    const { title, description, status, dueDate } = req.body;

    try {

        const newTodo = await Todo.create({
            title,
            description,
            status,
            dueDate
        });

        res.status(201).json({
            success: true,
            data: newTodo
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};



/*
 * @desc    Get todo by ID
 * @route   GET /api/todo/:id
 * @access  Public
 */
exports.getTodoById = async (req, res) => {

    const id = req.params.id;

    try {

        const todo = await Todo.findById(id);

        res.status(200).json({
            success: true,
            data: todo
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};



/*
 * @desc    Delete todo by ID
 * @route   DELETE /api/todo/:id
 * @access  Public
 */
exports.deleteTodo = async (req, res) => {

    const id = req.params.id;

    try {

        const deletedTodo = await Todo.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            data: deletedTodo
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};



/*
 * @desc    Update todo by ID
 * @route   PATCH /api/todo/:id
 * @access  Public
 */
exports.updateTodoById = async (req, res) => {

    const id = req.params.id;

    try {

        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            { ...req.body },
            { new: true }
        );

        res.status(200).json({
            success: true,
            data: updatedTodo
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};