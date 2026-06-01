import React, { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import CenterWrapper from '../../components/CenterWrapper'
import { API_URL } from '../../config/api'

const About = () => {
  const [pageData, setPageData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPageContent()
  }, [])

  const fetchPageContent = async () => {
    try {
      const response = await fetch(`${API_URL}/pages.php`)
      const data = await response.json()
      if (data.success) {
        try {
          const aboutData = JSON.parse(data.data.about)
          setPageData(aboutData)
        } catch (e) {
          // Fallback if not JSON
          setPageData({
            title: 'About ElectriFit',
            description: data.data.about || 'Content being updated',
            mission: '',
            vision: '',
            image: '',
            team: []
          })
        }
      }
    } catch (error) {
      console.error('Error fetching page content:', error)
      setPageData({
        title: 'About ElectriFit',
        description: 'Error loading content. Please try again later.',
        mission: '',
        vision: '',
        image: '',
        team: []
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div>Loading...</div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '80vh', backgroundColor: '#f8f9fa', padding: '40px 0' }}>
      <style>{`
        .about-section {
          background: white;
          border-radius: 12px;
          padding: 40px;
          margin-bottom: 30px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }
        .about-section h1 {
          color: #ff6b35;
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 20px;
          text-align: center;
        }
        .about-section h2 {
          color: #ff6b35;
          font-size: 32px;
          font-weight: 700;
          margin-top: 30px;
          margin-bottom: 20px;
        }
        .about-section h3 {
          color: #ff6b35;
          font-size: 24px;
          font-weight: 600;
          margin-top: 20px;
          margin-bottom: 15px;
        }
        .about-section p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 15px;
          font-size: 16px;
        }
        .hero-image {
          width: 100%;
          max-height: 400px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 30px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .mission-vision-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin: 30px 0;
        }
        .mission-card, .vision-card {
          background: linear-gradient(135deg, #fff5f1 0%, #ffe8e0 100%);
          padding: 25px;
          border-radius: 8px;
          border-left: 4px solid #ff6b35;
        }
        .mission-card h3, .vision-card h3 {
          color: #ff6b35;
          margin-bottom: 15px;
        }
        .team-section {
          margin-top: 40px;
        }
        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 25px;
          margin-top: 25px;
        }
        .team-member {
          background: white;
          padding: 25px 20px;
          border-radius: 12px;
          text-align: center;
          border: 2px solid #fff5f1;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        .team-member:hover {
          transform: translateY(-10px);
          box-shadow: 0 12px 24px rgba(255, 107, 53, 0.15);
          border-color: #ff6b35;
        }
        .team-member-icon {
          font-size: 48px;
          margin-bottom: 12px;
          display: block;
        }
        .team-member-image {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          object-fit: cover;
          margin: 0 auto 15px;
          border: 4px solid #ff6b35;
          box-shadow: 0 4px 12px rgba(255, 107, 53, 0.2);
        }
        .team-member h4 {
          color: #ff6b35;
          font-weight: 700;
          margin: 10px 0 5px 0;
          font-size: 18px;
        }
        .team-member p {
          color: #666;
          font-size: 14px;
          margin: 0;
          font-weight: 500;
        }
        @media (max-width: 768px) {
          .mission-vision-container {
            grid-template-columns: 1fr;
          }
          .about-section h1 {
            font-size: 32px;
          }
        }
      `}</style>

      <CenterWrapper>
        {pageData && (
          <div className="about-section">
            {/* Title */}
            <h1>{pageData.title || 'About ElectriFit'}</h1>

            {/* Hero Image */}
            {pageData.image && (
              <img src={pageData.image} alt="About ElectriFit" className="hero-image" />
            )}

            {/* Description */}
            {pageData.description && (
              <div>
                <p>{pageData.description}</p>
              </div>
            )}

            {/* Mission & Vision */}
            {(pageData.mission || pageData.vision) && (
              <div className="mission-vision-container">
                {pageData.mission && (
                  <div className="mission-card">
                    <h3>🎯 Our Mission</h3>
                    <p>{pageData.mission}</p>
                  </div>
                )}
                {pageData.vision && (
                  <div className="vision-card">
                    <h3>👁️ Our Vision</h3>
                    <p>{pageData.vision}</p>
                  </div>
                )}
              </div>
            )}

            {/* Team Section */}
            {pageData.team && pageData.team.length > 0 && (
              <div className="team-section">
                <h2>👥 Our Team</h2>
                <div className="team-grid">
                  {pageData.team.map((member, index) => (
                    <div key={index} className="team-member">
                      {member.icon && (
                        <span className="team-member-icon">{member.icon}</span>
                      )}
                      {member.image && (
                        <img src={member.image} alt={member.name} className="team-member-image" />
                      )}
                      <h4>{member.name}</h4>
                      <p>{member.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </CenterWrapper>
    </div>
  )
}

export default About
