const express = require('express');

const router = express.Router();

const {
    getTodos,
    createTodos,
    getTodoById,
    deleteTodo,
    updateTodoById
} = require('../controllers/to_do_listControllers');


/*
 * Route: /api/todo
 * Method: GET
 * Description: Get all todos
 * Access: Public
 */
router.get('/', getTodos);


/*
 * Route: /api/todo
 * Method: POST
 * Description: Create a new todo
 * Access: Public
 */
router.post('/', createTodos);


/*
 * Route: /api/todo/:id
 * Method: GET
 * Description: Get todo by ID
 * Access: Public
 * Parameters: id of todo
 */
router.get('/:id', getTodoById);


/*
 * Route: /api/todo/:id
 * Method: DELETE
 * Description: Delete a todo
 * Access: Public
 * Parameters: id of todo
 */
router.delete('/:id', deleteTodo);


/*
 * Route: /api/todo/:id
 * Method: PATCH
 * Description: Update a todo
 * Access: Public
 * Parameters: id of todo
 */
router.patch('/:id', updateTodoById);


module.exports = router;