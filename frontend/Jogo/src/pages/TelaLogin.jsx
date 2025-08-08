import React from 'react';
import "./telalogin.css";
import { TextField } from '../components/textfield';
import { Botao } from '../components/button';

const TelaLogin = () => {
  return (
    <div className='container'>
        <h1>Seja bem-vindo ao site!</h1>
        <TextField tipo={"text"} placeholder={"Nome"} />
        <TextField tipo={"password"} placeholder={"Senha"} />
        <Botao titulo={"Entrar"} />
    </div>
  )
};

export default TelaLogin;
