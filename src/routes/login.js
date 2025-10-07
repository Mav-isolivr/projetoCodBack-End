const express = require('express'); //IMPORTANDO O EXPRESS
const bcrypt = require('bcrypt'); //IMPORTANDO O MODULO DO BCRYPT
const Usuario = require('../models/Usuario.js'); //IMPORTANDO O MODEL Usuario

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const {email, senha} = req.body;
         //SELECT email,senha FROM usuario WHERE EMAIL = 'tal'         <- \
        const usuario = await Usuario.findOne({where: {email,}}); //   -> /
        if(!usuario){
            return res.status(401).json({msg: "Usuário incorreto!"})
        }

        const senhaValida = await bcrypt.compare(senha, usuario.senha); //RETORNA TRUE OU FALSE
        if(senhaValida){
            return res.status(200).json({msg: "Login realizado com sucessoooo!"});
        } else {
            return res.status(401).json({msg: "Usuario não valido ou incorreto"});
        }


    } catch (error) {
        res.status(400).json({msg: "Ocorreu um erro, tente novamente mais tarde."});
        console.log("Error", error);
    }
})


module.exports = router;