// import React from 'react'
import Button from './Button'
import './ImcTable.css'

const ImcTable = ({ data, imc, info, infoClass, resetCalc }) => {

    return (
        <div id='result-container'>
            <div id="imc-number">Seu Imc: <span className={infoClass}>{imc.toFixed(1)}</span></div>
            <div id="imc-info">Situação atual: <span className={infoClass}>{info}</span></div>
            <h3>Confira as classificações:</h3>
            <div id="imc-table">
                <div className="table-header">
                    <h4>IMC</h4>
                    <h4>Classificação</h4>
                    <h4>Obesidade</h4>
                </div>
                {data.map((item) => (
                    <div className="table-data" key={item.info}>
                        <p>{item.classification}</p>
                        <p>{item.info}</p>
                        <p>{item.obesity}</p>
                    </div>

                ))}
            </div>
            <Button id='back-btn' text='Voltar' action={resetCalc} />
        </div>
    )
}

export default ImcTable