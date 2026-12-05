const express = require('express');
const mongoose = require('mongoose');

/**
 * Applies optional Mongoose populate configuration to a query.
 */
function applyPopulate(query, populate) {
    return populate ? query.populate(populate) : query;
}

/**
 * Creates an Express router with standard CRUD endpoints for a Mongoose model:
 * GET /, GET /:id, POST /, PUT /:id, PATCH /:id, DELETE /:id.
 */
function createCrudRouter(Model, { populate } = {}) {
    const router = express.Router();

    router.param('id', (req, res, next, id) => {
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ message: 'Invalid ID format' });
        }
        next();
    });

    router.get('/', async (req, res) => {
        const items = await applyPopulate(Model.find(), populate);
        res.status(200).json(items);
    });

    router.get('/:id', async (req, res) => {
        const item = await applyPopulate(Model.findById(req.params.id), populate);
        if (!item) {
            return res.status(404).json({ message: `${Model.modelName} not found` });
        }
        res.status(200).json(item);
    });

    router.post('/', async (req, res) => {
        const created = await Model.create(req.body || {});
        const result = populate
            ? await applyPopulate(Model.findById(created._id), populate)
            : created;
        res.status(201).json(result);
    });

    async function updateById(req, res) {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ message: 'Request body cannot be empty' });
        }

        const updated = await applyPopulate(
            Model.findByIdAndUpdate(req.params.id, req.body, {
                returnDocument: 'after',
                runValidators: true,
            }),
            populate
        );

        if (!updated) {
            return res.status(404).json({ message: `${Model.modelName} not found` });
        }
        res.status(200).json(updated);
    }

    router.put('/:id', updateById);
    router.patch('/:id', updateById);

    router.delete('/:id', async (req, res) => {
        const deleted = await Model.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: `${Model.modelName} not found` });
        }
        res.status(200).json({ message: `${Model.modelName} deleted`, data: deleted });
    });

    return router;
}

module.exports = createCrudRouter;
