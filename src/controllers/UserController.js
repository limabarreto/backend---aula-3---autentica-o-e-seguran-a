import { PrismaClient } from "../database/PrismaClient.js";

export class UserController{

    async findAllUsers (request, response) {
        const user = await prismaClient.user.findMany();
        return response.json(user).send();
    }

    async  saveUser (request, response){
        const { name, email, phone } = request.body;

        const user = await prismaClient.user.create ({
            data: {name, email, phone}
        })
        return response.status(201).json(user);

    }

    async updateUser (request, response) {
    const {id} = request.params;
    const {name, email, phone} = request.body;
    // const user = await pool.query('SELECT * FROM usuarios WHERE id = $1', [id])
    const userExist = await prismaClient.user.findUnique({
        where: {id}
    })
    if(!userExist){
        return response.status(404).json("Usuario não encontrado");
    }
    // const u = await pool.query('UPDATE usuarios SET nome = $1, email = $2, telefone = $3 WHERE id = $4 returning *', [nome, email, telefone, id])
    const user = await prismaClient.user.update({
        data: {name, email, phone},
        where: {id}
    })

    return response.status(200).json(user);

}
 async deleteUser (request, response) {
    const { id } = request.params;

    const userExist = await prismaClient.user.findUnique({
        where: {id}

    })
    if(userExist){
        return response.status(404).json("Usuario não encontrado");
    }

    // await pool.query('DELETE FROM usuarios WHERE id = $1', [id]);
    await prismaClient.user.delete( {where: {id}});
    return response.status(204).send(); // sucesso, sem conteúdo
}



}