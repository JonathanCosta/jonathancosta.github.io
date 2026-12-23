import { useMemo, useState } from 'react';
import type { Project, ProjectCategory } from '../../data/projects';

type Filter = 'todos' | ProjectCategory;

/** Somente os campos consumidos pela UI — mantém o payload da ilha enxuto. */
export type ProjectExplorerItem = Pick<
  Project,
  | 'slug'
  | 'name'
  | 'eyebrow'
  | 'category'
  | 'categoryLabel'
  | 'kind'
  | 'summary'
  | 'technologies'
  | 'visual'
  | 'status'
  | 'repository'
  | 'demo'
  | 'image'
>;

export default function ProjectExplorer({ projects }: { projects: ProjectExplorerItem[] }) {
  const [filter, setFilter] = useState<Filter>('todos');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('pt-BR');
    return projects.filter((project) => {
      const matchesCategory = filter === 'todos' || project.category === filter;
      const searchable = [project.name, project.summary, project.categoryLabel, ...project.technologies]
        .join(' ')
        .toLocaleLowerCase('pt-BR');
      return matchesCategory && (!normalized || searchable.includes(normalized));
    });
  }, [filter, projects, query]);

  const filters: { label: string; value: Filter }[] = [
    { label: 'Todos', value: 'todos' },
    { label: 'Cases profissionais', value: 'profissional' },
    { label: 'PWAs e utilitários', value: 'pwa' },
    { label: 'Educativos', value: 'educativo' },
    { label: 'Experimentais', value: 'experimental' },
  ];

  return (
    <div className="project-explorer">
      <div className="project-explorer__tools">
        <div className="filter-list" role="group" aria-label="Filtrar projetos">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              className={`filter-chip ${filter === item.value ? 'is-active' : ''}`}
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <label className="project-search">
          <span className="sr-only">Buscar projetos</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></svg>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por projeto ou tecnologia" />
        </label>
      </div>
      <p className="project-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'projeto encontrado' : 'projetos encontrados'}</p>
      {filtered.length > 0 ? (
        <div className="project-grid">
          {filtered.map((project) => (
            <article className="project-card" key={project.slug}>
              {project.image ? (
                <div className="project-card__visual-link">
                  <div className="project-visual project-visual--image">
                    <img src={project.image.src} alt={project.image.alt} loading="lazy" decoding="async" width={1440} height={720} />
                  </div>
                </div>
              ) : (
                <a className="project-card__visual-link" href={`/projetos/${project.slug}/`} aria-hidden="true" tabIndex={-1}>
                  <div className={`project-visual visual-${project.visual} project-visual--compact`} aria-hidden="true">
                  <div className="visual-windowbar"><i></i><i></i><i></i><span>{project.eyebrow}</span></div>
                  {project.visual === 'flow' && <div className="visual-flow"><div className="flow-node"><b>LOJA</b><small>Pedidos</small></div><span className="flow-link">→</span><div className="flow-node flow-node--accent"><b>WORKER</b><small>Fila / Retry</small></div><span className="flow-link">→</span><div className="flow-node"><b>ERP</b><small>Dados</small></div></div>}
                  {project.visual === 'list' && <div className="visual-list"><div className="visual-total"><span>LISTA ATUAL</span><strong>Minha compra <b>03 itens</b></strong></div>{['Arroz integral','Leite','Café'].map((item, i) => <div className="visual-list-row" key={item}><i></i><span>{item}</span><b>{['R$ 12,90','R$ 5,49','R$ 18,00'][i]}</b></div>)}</div>}
                  {project.visual === 'wardrobe' && <div className="visual-wardrobe"><div className="wardrobe-piece wardrobe-piece--one"></div><div className="wardrobe-piece wardrobe-piece--two"></div><div className="wardrobe-piece wardrobe-piece--three"></div><div className="wardrobe-note"><span>LOOK DO DIA</span><b>Combinações</b><small>Acervo local</small></div></div>}
                  {project.visual === 'calendar' && <div className="visual-calendar"><div className="calendar-head"><b>MEU HISTÓRICO</b><span>◦ ◦ ◦</span></div><div className="calendar-days">{Array.from({ length: 21 }, (_, i) => <i className={[2, 5, 8, 13, 17].includes(i) ? 'selected' : ''} key={i}>{i + 1}</i>)}</div></div>}
                  {project.visual === 'alphabet' && <div className="visual-letters"><b>A</b><b>B</b><b>C</b><span>OUVIR · DESCOBRIR · APRENDER</span></div>}
                  {project.visual === 'space' && <div className="visual-space"><span className="planet planet--one"></span><span className="planet planet--two"></span><span className="planet planet--three"></span><b>EXPLORAÇÃO DO SISTEMA SOLAR</b></div>}
                  <div className="visual-bottom"><span>JM / LAB</span><span>CASE / {project.category.toUpperCase()}</span></div>
                  </div>
                </a>
              )}
              <div className="project-card__content">
                <div className="project-card__meta"><span>{project.kind}</span><span>{project.categoryLabel}</span>{project.status && <span className="project-status">{project.status}</span>}</div>
                <h3><a href={`/projetos/${project.slug}/`}>{project.name}</a></h3>
                <p>{project.summary}</p>
                <div className="tag-list">{project.technologies.slice(0, 5).map((technology) => <span key={technology}>{technology}</span>)}</div>
                <div className="project-card__links">
                  <a className="text-link" href={`/projetos/${project.slug}/`}>Ver estudo de caso <span aria-hidden="true">↗</span></a>
                  <div className="project-card__external">
                    {project.repository && <a href={project.repository} target="_blank" rel="noopener noreferrer" aria-label={`Repositório de ${project.name}`}><span aria-hidden="true">⌘</span></a>}
                    {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Demonstração de ${project.name}`}><span aria-hidden="true">↗</span></a>}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state"><strong>Nenhum projeto encontrado.</strong><span>Tente outro termo ou selecione uma categoria diferente.</span><button type="button" onClick={() => { setFilter('todos'); setQuery(''); }}>Limpar filtros</button></div>
      )}
    </div>
  );
}
