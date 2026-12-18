import {
  ArrowRight,
  Flame,
  Handshake,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { FiInstagram, FiLinkedin, FiYoutube } from 'react-icons/fi';
import './ProdutorBio.css';
import {
  PROFILE,
  BIO_LINKS,
  SOCIAL_LINKS,
  type BioLink,
  type BioLinkIconId,
  type SocialIconId,
} from './links';
import './ProdutorBio.css';

const BIO_ICONS: Record<BioLinkIconId, React.ReactNode> = {
  flame: <Flame size={22} strokeWidth={2} />,
  handshake: <Handshake size={22} strokeWidth={2} />,
  message: <MessageCircle size={22} strokeWidth={2} />,
  mail: <Mail size={22} strokeWidth={2} />,
};

const SOCIAL_ICONS: Record<SocialIconId, React.ReactNode> = {
  instagram: <FiInstagram size={20} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={20} strokeWidth={1.8} />,
  youtube: <FiYoutube size={20} strokeWidth={1.8} />,
  linkedin: <FiLinkedin size={20} strokeWidth={1.8} />,
  email: <Mail size={20} strokeWidth={1.8} />,
};

export function ProdutorBio() {
  const handleLinkClick = (link: BioLink) => {
    console.log(`Clique no link: ${link.id}`);
  };

  return (
    <main className="page-wrapper">
      <div className="bio-container">
        {/* Cabeçalho do Perfil */}
        <header className="profile-header">
          <div className="avatar-ring">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="profile-avatar"
            />
          </div>
          <h1 className="profile-name">{PROFILE.name}</h1>
          <span className="profile-handle">{PROFILE.handle}</span>
          <p className="profile-bio">{PROFILE.bio}</p>
        </header>

        {/* Lista de Botões */}
        <nav className="links-list" aria-label="Links principais">
          {BIO_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target={link.url.startsWith('mailto:') ? '_self' : '_blank'}
              rel="noopener noreferrer"
              onClick={() => handleLinkClick(link)}
              className={`link-card link-card--${link.variant}`}
            >
              <span className="link-icon" aria-hidden="true">
                {BIO_ICONS[link.icon]}
              </span>

              <div className="link-content">
                <div className="link-title-row">
                  <strong className="link-title">{link.title}</strong>
                  {link.badge && <span className="link-badge">{link.badge}</span>}
                </div>
                {link.subtitle && (
                  <span className="link-subtitle">{link.subtitle}</span>
                )}
              </div>

              <span className="link-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        {/* Rodapé com Redes Sociais */}
        <footer className="bio-footer">
          <div className="social-links" aria-label="Redes sociais">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.url.startsWith('mailto:') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="footer-copy">
            © {new Date().getFullYear()} {PROFILE.name} • Todos os direitos reservados
          </p>
        </footer>
      </div>
    </main>
  );
}

export default ProdutorBio;
