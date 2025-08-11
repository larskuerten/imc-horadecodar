import { useState } from 'react'
import { data } from './data/data'
import ImcCalc from './components/ImcCalc'
import ImcTable from './components/imcTable'
import './App.css'

function App() {

  const calcImc = (e, height, weight) => {
    e.preventDefault();

    if (!height || !weight) return;

    const heightFloat = +height.replace(',', '.');
    const weightFloat = +weight.replace(',', '.');
    const imc = weightFloat / (Math.pow(heightFloat, 2));
    setImc(imc)

    // My Solution
    // for (let i = 0; i < data.length; i++) {
    //   if ((imc >= data[i].min) && (imc <= data[i].max)) {
    //     setInfoClass(data[i].infoClass)
    //     setInfo(data[i].info)
    //   }
    // }

    // Instructor solution
    data.forEach((item) => {
      if (imc >= item.min && imc <= item.max) {
        setInfo(item.info)
        setInfoClass(item.infoClass)
      }
    })

    if (!info) return

  }

  const resetCalc = (e) => {
    e.preventDefault();
    setImc('');
    setInfo('')
    setInfoClass('')
  }

  const [imc, setImc] = useState('')
  const [info, setInfo] = useState('')
  const [infoClass, setInfoClass] = useState('')

  return (
    <div className='container'>
      {!imc ? <ImcCalc calcImc={calcImc} /> : <ImcTable data={data} imc={imc} info={info} infoClass={infoClass} resetCalc={resetCalc} />}
    </div>
  )
}

export default App
