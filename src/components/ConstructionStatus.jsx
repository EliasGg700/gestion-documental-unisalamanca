import { Wrench, CheckCircle2 } from 'lucide-react';

export function ConstructionStatus() {
  return (
    <section className="construction-panel" aria-labelledby="gestion-doc-hero-title">
      <div className="hero-eyebrow">
        <span className="eyebrow-line" aria-hidden="true" />
        <span>Plataforma en construcción</span>
        <span className="eyebrow-line" aria-hidden="true" />
      </div>

      <h1 id="gestion-doc-hero-title" className="hero-title">
        Estamos construyendo <span>Gestión Documental</span>
      </h1>

      <p className="hero-subtitle">Sistema de Gestión Documental Institucional</p>

      <div className="hero-logo-wrap">
        <img
          src="/logo-unisalamanca.png"
          alt="Logo Corporación Universitaria Empresarial de Salamanca"
          className="hero-logo"
        />
      </div>

      <p className="hero-description">
        Actualmente estamos trabajando en el desarrollo e implementación de la plataforma
        para ofrecer una experiencia moderna, segura y confiable.
      </p>

      <div className="progress-card">
        <div className="status-banner" role="status">
          <CheckCircle2 size={16} className="status-banner-icon" aria-hidden="true" />
          <span>Sitio actualmente en construcción. Próximamente disponible.</span>
        </div>

        <div className="progress-header">
          <div className="progress-label">
            <Wrench size={16} className="progress-label-icon" aria-hidden="true" />
            Estado actual del desarrollo
          </div>
          <span className="progress-percent">45% completado</span>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={45}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progreso de construcción de Gestión Documental"
        >
          <div className="progress-fill" />
        </div>
      </div>
    </section>
  );
}
