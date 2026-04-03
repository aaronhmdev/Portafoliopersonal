import { useState } from 'react'

interface SkillItem {
  name: string
  level: number
  icon: string
}

interface SkillCategory {
  category: string
  icon: string
  items: SkillItem[]
}

const skillsData: SkillCategory[] = [
  {
    category: 'Frontend',
    icon: '🎨',
    items: [
      { name: 'React.js', level: 95, icon: '⚛️' },
      { name: 'TypeScript', level: 90, icon: '📘' },
      { name: 'Tailwind CSS', level: 95, icon: '🎯' },
      { name: 'Framer Motion', level: 88, icon: '✨' },
      { name: 'Next.js', level: 85, icon: '🚀' },
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    items: [
      { name: 'Node.js', level: 92, icon: '🟢' },
      { name: 'Express.js', level: 90, icon: '🚂' },
      { name: 'MongoDB', level: 88, icon: '🍃' },
      { name: 'PostgreSQL', level: 85, icon: '🐘' },
      { name: 'REST APIs', level: 93, icon: '🔌' },
    ],
  },
  {
    category: 'Herramientas',
    icon: '🛠️',
    items: [
      { name: 'Git/GitHub', level: 95, icon: '🐙' },
      { name: 'Vercel', level: 92, icon: '▲' },
      { name: 'Docker', level: 80, icon: '🐳' },
      { name: 'AWS', level: 78, icon: '☁️' },
      { name: 'CI/CD', level: 85, icon: '⚡' },
    ],
  },
]

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState(0)

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #1a1a2e 100%)',
    padding: '2rem',
  }

  const contentStyle = {
    maxWidth: '1000px',
    width: '100%',
  }

  const titleStyle = {
    fontSize: '3rem',
    fontWeight: 'bold',
    textAlign: 'center' as const,
    marginBottom: '1rem',
    background: 'linear-gradient(to right, #ffffff, #38BDF8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text' as const,
  }

  const subtitleStyle = {
    textAlign: 'center' as const,
    color: '#b0b0b0',
    marginBottom: '3rem',
    fontSize: '1.1rem',
  }

  const categoryButtonsStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginBottom: '3rem',
    flexWrap: 'wrap' as const,
  }

  const getCategoryButtonStyle = (isSelected: boolean) => ({
    padding: '0.75rem 1.5rem',
    background: isSelected
      ? 'linear-gradient(to right, #38BDF8, #00D9FF)'
      : 'rgba(56, 189, 248, 0.1)',
    color: isSelected ? '#000' : '#38BDF8',
    border: isSelected ? 'none' : '2px solid #38BDF8',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    fontSize: '1rem',
  })

  const skillsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
  }

  const skillCardStyle = {
    background: 'rgba(30, 30, 50, 0.6)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '1rem',
    padding: '1.5rem',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  }

  const skillCardHoverStyle = {
    background: 'rgba(30, 30, 50, 0.9)',
    borderColor: '#38BDF8',
    boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)',
    transform: 'translateY(-5px)',
  }

  const skillCardTitleStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: '1rem',
  }

  const skillItemStyle = {
    marginBottom: '1rem',
  }

  const skillNameStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.5rem',
    color: '#b0b0b0',
    fontSize: '0.95rem',
  }

  const skillBarContainerStyle = {
    width: '100%',
    height: '8px',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '4px',
    overflow: 'hidden',
  }

  const getSkillBarStyle = (level: number) => ({
    height: '100%',
    width: `${level}%`,
    background: `linear-gradient(to right, #38BDF8, #00D9FF)`,
    borderRadius: '4px',
    transition: 'width 0.5s ease',
  })

  return (
    <section id="skills" style={containerStyle}>
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div style={contentStyle}>
        <h2 style={titleStyle}>Habilidades Técnicas</h2>
        <p style={subtitleStyle}>Herramientas y tecnologías que domino</p>

        {/* Category Buttons */}
        <div style={categoryButtonsStyle}>
          {skillsData.map((skill, index) => (
            <button
              key={index}
              style={getCategoryButtonStyle(selectedCategory === index)}
              onClick={() => setSelectedCategory(index)}
              onMouseEnter={(e) => {
                if (selectedCategory !== index) {
                  e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'
                  e.currentTarget.style.transform = 'scale(1.05)'
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== index) {
                  e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)'
                  e.currentTarget.style.transform = 'scale(1)'
                }
              }}
            >
              <span style={{ marginRight: '0.5rem' }}>{skill.icon}</span>
              {skill.category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div style={skillsGridStyle}>
          {skillsData[selectedCategory].items.map((item, index) => (
            <div
              key={index}
              style={skillCardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = skillCardHoverStyle.background as string
                e.currentTarget.style.borderColor = skillCardHoverStyle.borderColor as string
                e.currentTarget.style.boxShadow = skillCardHoverStyle.boxShadow as string
                e.currentTarget.style.transform = skillCardHoverStyle.transform as string
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = skillCardStyle.background as string
                e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.2)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={skillCardTitleStyle}>
                <span style={{ marginRight: '0.5rem' }}>{item.icon}</span>
                {item.name}
              </div>

              <div style={skillItemStyle}>
                <div style={skillNameStyle}>
                  <span>Proficiency</span>
                  <span style={{ color: '#38BDF8', fontWeight: 'bold' }}>{item.level}%</span>
                </div>
                <div style={skillBarContainerStyle}>
                  <div style={getSkillBarStyle(item.level)} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
