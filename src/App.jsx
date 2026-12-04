import React, { useState } from "react";
import {
  LayoutDashboard, FolderOpen, Ruler, Sofa,
  Settings, Plus, Search, Bell, MoreHorizontal,
  ArrowUpRight, DraftingCompass, House, Layers
} from "lucide-react";

export default function App() {
  const [projects, setProjects] = useState([
    { id: 1, name: "Residência Aurora", type: "Residencial", date: "03 DEZ 2026", color: "#D8CFC0" },
    { id: 2, name: "Apartamento 204", type: "Interiores", date: "28 NOV 2026", color: "#B9B1A5" },
    { id: 3, name: "Casa Contemporânea", type: "Residencial", date: "21 NOV 2026", color: "#C5B9A7" }
  ]);

  const [active, setActive] = useState("Visão geral");
  const [search, setSearch] = useState("");

  function newProject() {
    const name = window.prompt("Qual será o nome do seu projeto?");
    if (!name || !name.trim()) return;

    setProjects([
      {
        id: Date.now(),
        name: name.trim(),
        type: "Novo projeto",
        date: new Date().toLocaleDateString("pt-BR"),
        color: "#D8CFC0"
      },
      ...projects
    ]);
  }

  const menu = [
    { name: "Visão geral", icon: LayoutDashboard },
    { name: "Meus projetos", icon: FolderOpen },
    { name: "Planta baixa", icon: Ruler },
    { name: "Interiores", icon: Sofa }
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><DraftingCompass size={23}/></div>
          <div>
            <h2>STUDIO FLOSANTI</h2>
            <span>ARCHITECTURE & INTERIORS</span>
          </div>
        </div>

        <div className="menu-label">WORKSPACE</div>

        <nav>
          {menu.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${active === item.name ? "selected" : ""}`}
                onClick={() => setActive(item.name)}
              >
                <Icon size={18}/>
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="menu-label">PREFERÊNCIAS</div>
          <button className="nav-item" onClick={() => setActive("Configurações")}>
            <Settings size={18}/>
            <span>Configurações</span>
          </button>

          <div className="profile">
            <div className="avatar">F</div>
            <div>
              <strong>Studio Flosanti</strong>
              <span>Personal workspace</span>
            </div>
            <MoreHorizontal size={19}/>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> {active}
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Notificações">
              <Bell size={19}/>
            </button>
            <div className="top-avatar">F</div>
          </div>
        </header>

        <section className="content">
          <div className="welcome">
            <div>
              <span className="eyebrow">QUARTA-FEIRA, 03 DE DEZEMBRO</span>
              <h1>Um espaço para<br/><em>criar e transformar.</em></h1>
              <p>Seus projetos de arquitetura e interiores em um só lugar.</p>
            </div>
            <button className="new-button" onClick={newProject}>
              <Plus size={18}/> Novo projeto
            </button>
          </div>

          <div className="stats">
            <div className="stat-card">
              <span>PROJETOS CRIADOS</span>
              <strong>{projects.length.toString().padStart(2, "0")}</strong>
              <FolderOpen size={20}/>
            </div>
            <div className="stat-card">
              <span>PLANTAS BAIXAS</span>
              <strong>00</strong>
              <Ruler size={20}/>
            </div>
            <div className="stat-card">
              <span>AMBIENTES 3D</span>
              <strong>00</strong>
              <Layers size={20}/>
            </div>
          </div>

          <div className="section-heading">
            <div>
              <span className="eyebrow">SEU ESPAÇO CRIATIVO</span>
              <h2>{active === "Visão geral" ? "Projetos recentes" : active}</h2>
            </div>
            <div className="search-box">
              <Search size={17}/>
              <input
                placeholder="Buscar projeto..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="project-grid">
            {projects.filter(p => p.name.toLowerCase().includes(search.toLowerCase())).map(project => (
              <article className="project-card" key={project.id}>
                <div className="project-cover" style={{ backgroundColor: project.color }}>
                  <div className="cover-decoration">
                    <House size={52} strokeWidth={0.8}/>
                  </div>
                  <span className="project-tag">{project.type}</span>
                  <button className="card-more" aria-label="Mais opções">
                    <MoreHorizontal size={20}/>
                  </button>
                </div>
                <div className="project-info">
                  <div>
                    <h3>{project.name}</h3>
                    <span>Atualizado em {project.date}</span>
                  </div>
                  <button className="open-project" aria-label="Abrir projeto">
                    <ArrowUpRight size={19}/>
                  </button>
                </div>
              </article>
            ))}

            <button className="add-card" onClick={newProject}>
              <div className="add-circle"><Plus size={24}/></div>
              <strong>Criar novo projeto</strong>
              <span>Comece uma nova ideia do zero</span>
            </button>
          </div>

          <footer>
            <span>STUDIO FLOSANTI</span>
            <span>DESIGN YOUR SPACE. DEFINE YOUR WORLD.</span>
          </footer>
        </section>
      </main>
    </div>
  );
                    }
