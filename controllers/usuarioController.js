

const users = require('../db/users.json');

const userController = {
    getSaludo: (req, res) => {
        res.status(200).json({ mensaje: "¡Hola! Bienvenido a la API" });
    },

    createUser: (req, res) => {
        const { name, email } = req.body;

        // Validación personalizada con diferentes códigos de estado
        if (!name && !email) {
            return res.status(400).json({ 
                error: "Faltan todos los campos requeridos",
                code: "MISSING_ALL_FIELDS"
            });
        }

        if (!name) {
            return res.status(422).json({ 
                error: "El nombre es obligatorio",
                code: "MISSING_NAME"
            });
        }

        if (!email) {
            return res.status(422).json({ 
                error: "El email es obligatorio",
                code: "MISSING_EMAIL"
            });
        }

        if (name.length < 3) {
            return res.status(422).json({ 
                error: "El nombre debe tener al menos 3 caracteres",
                code: "INVALID_NAME_LENGTH"
            });
        }

        if (!email.includes('@')) {
            return res.status(422).json({ 
                error: "El email no es válido",
                code: "INVALID_EMAIL_FORMAT"
            });
        }

        // Verificar si el email ya existe
        const emailExists = users.users.some(user => user.email === email);
        if (emailExists) {
            return res.status(409).json({ 
                error: "El email ya está registrado",
                code: "EMAIL_ALREADY_EXISTS"
            });
        }

        const newUser = {
            id: users.users.length + 1,
            name,
            email
        };

        try {
            users.users.push(newUser);
            res.status(201).json({ 
                mensaje: "Usuario creado exitosamente",
                usuario: newUser,
                code: "USER_CREATED"
            });
        } catch (error) {
            res.status(500).json({ 
                error: "Error interno al crear usuario",
                code: "INTERNAL_SERVER_ERROR"
            });
        }
    },

    updateUser: (req, res) => {
        const { id } = req.params;
        const userIndex = users.users.findIndex(user => user.id === parseInt(id));

        if (userIndex === -1) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        try {
            users.users[userIndex] = { ...users.users[userIndex], ...req.body };
            res.status(200).json({ 
                mensaje: `Usuario ${id} actualizado`,
                usuario: users.users[userIndex]
            });
        } catch (error) {
            res.status(500).json({ error: "Error al actualizar usuario" });
        }
    },

    deleteUser: (req, res) => {
        const { id } = req.params;
        const userIndex = users.users.findIndex(user => user.id === parseInt(id));

        if (userIndex === -1) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        try {
            users.users.splice(userIndex, 1);
            res.status(200).json({ mensaje: `Usuario ${id} eliminado` });
        } catch (error) {
            res.status(500).json({ error: "Error al eliminar usuario" });
        }
    },

    getUserByParams: (req, res) => {
        res.status(200).json({ parametros: req.params });
    },

    getUserByQuery: (req, res) => {
        res.status(200).json({ queryParams: req.query });
    }
};

module.exports = userController;