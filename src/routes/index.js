
import {Router} from "express";
import { UserController } from "../controllers/UserController";

const router = Router();

const userController = new UserController();

router.get ("/user", userController.findAllUsers)
router.post("/user", userController.saveUser)
router.put("/user/:id", userController.updateUser )
router.delete("/user/:id", userController.deleteUser)

    // try {
    //     const usuario = await pool.query(
    //         'INSERT INTO usuarios (nome, email, telefone) VALUES ($1, $2, $3) RETURNING *',
    //         [nome, email, telefone]  // ← aqui a vírgula separa os parâmetros
    //     );

    //     return response.status(201).json(usuario.rows[0]); // retorna apenas o usuário criado
    // } catch (err) {
    //     console.error(err);
    //     return response.status(500).json({ error: "Erro ao criar usuário" });
    // }


export default router;