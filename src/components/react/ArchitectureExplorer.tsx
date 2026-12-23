import { useState } from 'react';

const layers = [
  {
    id: 'application', number: '01', label: 'Aplicação e e-commerce', short: 'PLATAFORMAS',
    title: 'Aplicações que sustentam a operação',
    description: 'Desenvolvimento, customização, manutenção e evolução de plataformas de comércio eletrônico e sistemas web.',
    stack: ['PHP', 'Magento', 'WooCommerce', 'Shopify', 'JavaScript'],
  },
  {
    id: 'integration', number: '02', label: 'Integrações e dados', short: 'COMUNICAÇÃO',
    title: 'Sistemas que precisam conversar',
    description: 'Integração entre loja, ERP e serviços externos, com atenção a consistência, retentativas, rastreabilidade e automação.',
    stack: ['REST APIs', 'Webhooks', 'ERP', 'MySQL', 'Filas'],
  },
  {
    id: 'infrastructure', number: '03', label: 'Infraestrutura e operação', short: 'AMBIENTE',
    title: 'A base onde o software funciona',
    description: 'Análise e manutenção de servidores, serviços web, banco de dados e ambientes de execução.',
    stack: ['Linux', 'Nginx', 'Apache', 'PHP-FPM', 'Docker'],
  },
];

export default function ArchitectureExplorer() {
  const [selected, setSelected] = useState(layers[0].id);
  const active = layers.find((layer) => layer.id === selected) ?? layers[0];

  return (
    <div className="architecture-explorer">
      <div className="architecture-explorer__layers" role="group" aria-label="Camadas de atuação">
        {layers.map((layer) => (
          <button
            type="button"
            key={layer.id}
            className={`architecture-layer ${selected === layer.id ? 'is-selected' : ''}`}
            onClick={() => setSelected(layer.id)}
            aria-pressed={selected === layer.id}
          >
            <span className="architecture-layer__number">{layer.number}</span>
            <span className="architecture-layer__main"><b>{layer.label}</b><small>{layer.short}</small></span>
            <span className="architecture-layer__arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div className="architecture-explorer__detail" aria-live="polite">
        <span className="eyebrow">CAMADA {active.number} / {active.short}</span>
        <h2>{active.title}</h2>
        <p>{active.description}</p>
        <div className="tag-list">{active.stack.map((item) => <span key={item}>{item}</span>)}</div>
      </div>
    </div>
  );
}
