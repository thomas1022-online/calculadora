import React, { useState } from 'react'
import './App.css'

function App() {

const[numero1, setNumero1] = useState(0)
const[numero2, setNumero2] = useState(0)
const[resultado, setResultado] = useState(0)

function HandleChangeNumero1(event: React.ChangeEvent< HTMLInputElement>){
  setNumero1(Number(event.target.value));
}
function HandleChangeNumero2(event: React.ChangeEvent< HTMLInputElement>){
  setNumero2(Number(event.target.value));

}
function HandleSoma(){
  setResultado(numero1+numero2)
  
}
function HandleSubtracao(){
setResultado(numero1-numero2)
}

function HandleDivisao(){
  setResultado(numero1/numero2)

}

function HandleMultiplicar(){

  setResultado(numero1*numero2)
}

  return (
    <>
      <div className='cacl-container'>
        <h1>atividade calculadora</h1>
        <input type="number" onChange={HandleChangeNumero1} name='numero1'/>
        <input type="number"  onChange={HandleChangeNumero2} name='numero2'/>

        <div className='calc-botoes'>
          <button onClick={HandleSoma}>+</button>
          <button onClick={HandleSubtracao}>-</button>
          <button onClick={HandleDivisao}>/</button>
          <button onClick={HandleMultiplicar}>*</button>
        </div>

        <div className='calc-resultado'>
          <h2>Resultado</h2>
          <div className='calc-valorResultado'>
            <h3>
              {resultado}
            </h3>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
