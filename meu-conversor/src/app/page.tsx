'use client'

import { useState } from 'react'

const COTACOES = {
  USD: 5.00,
  EUR: 6.00,
  ARS: 0.006
}
type MoedaTipo = keyof typeof COTACOES;

export default function Home () {
  const [reais,SetReais] = useState<number>(0)
  const [moedaSelecionada, setMoedaSelecionada] = useState<MoedaTipo>('USD')

  const taxaAnual = COTACOES[moedaSelecionada]
 const resultado = reais / taxaAnual

  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '50px', fontFamily: 'sans-serif' }}>
      <h1 style={{color: '#00ff37ff'}}> Conversor de Moedas </h1>
      
      <p>Converta de <span style={{ color: '#00ff37ff' }}>Real</span> para outras moedas instantaneamente</p>
      
      

      <div style={{ background: '#c4c5c4ff', padding: '20px', borderRadius: '15px', width: '320px', boxShadow: '0 4px 6px rgba(241, 18, 18, 0.1)' }}>
        
        {/* Input de Valor */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '5px' }}>Valor em Reais (R$):</label>
          <input 
            type="number" 
            value={reais ===0 ? '' : reais}
            onChange={(e) => SetReais(Number(e.target.value))}
            style={{ color: 'black',width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #000000ff', backgroundColor: 'white' }}
          />
        </div>

        {/* Seletor de Moeda */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: '#f5f5f5ff', display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '5px' }}>Converter para:</label>
          <select 
            value={moedaSelecionada}
            onChange={(e) => setMoedaSelecionada(e.target.value as MoedaTipo)}
            style={{ color: 'black', width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #000000ff', backgroundColor: '#ffffffff' }}
          >
            <option value="USD">Dólar (USD)</option>
            <option value="EUR">Euro (EUR)</option>
            <option value="ARS">Peso Argentino (ARS)</option>
          </select>
        </div>

        {/* Resultado Dinâmico */}
        <div style={{ textAlign: 'center', marginTop: '20px', padding: '15px',border: '1px solid #000000ff', backgroundColor: '#ffffffff', borderRadius: '10px' }}>
          <span style={{ fontSize: '0.8rem', color: '#888' }}>Resultado estimado:</span>
          <h2 style={{ color: '#2ecc71', margin: '5px 0' }}>
            {moedaSelecionada} {resultado.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>
          <small style={{ color: '#aaa' }}>1 {moedaSelecionada} = R$ {taxaAnual.toFixed(2)}</small>
        </div>
      </div>
    </main>
  )
}