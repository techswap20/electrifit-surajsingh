import React, { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { API_URL } from '../../config/api'

const Privacy = () => {
  const [privacyData, setPrivacyData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPrivacyContent()
  }, [])

  const fetchPrivacyContent = async () => {
    try {
      const response = await fetch(`${API_URL}/pages.php`)
      const data = await response.json()
      if (data.success) {
        try {
          const parsed = JSON.parse(data.data.privacy)
          setPrivacyData(parsed)
        } catch (e) {
          // Fallback to plain text if not JSON
          setPrivacyData({
            title: 'Privacy Policy',
            content: data.data.privacy || 'Privacy Policy is being updated...'
          })
        }
      }
    } catch (error) {
      console.error('Error fetching privacy:', error)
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
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--muted-bg)', padding: '60px 0' }}>
      <style>{`
        .content-section {
          background: white;
          border-radius: 12px;
          padding: 40px;
          max-width: 900px;
          margin: 0 auto 30px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }
        .content-section h1 {
          color: var(--primary);
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 15px;
          text-align: center;
        }
        .content-section h2 {
          color: var(--primary);
          font-size: 32px;
          font-weight: 700;
          margin-top: 30px;
          margin-bottom: 20px;
        }
        .content-section h3 {
          color: var(--primary);
          font-size: 24px;
          font-weight: 600;
          margin-top: 20px;
          margin-bottom: 15px;
        }
        .content-section p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 15px;
        }
        .content-section ul, .content-section ol {
          color: #666;
          margin-bottom: 15px;
          padding-left: 20px;
        }
        .content-section li {
          margin-bottom: 8px;
          line-height: 1.6;
        }
      `}</style>

      <div className="content-section">
        <h1>{privacyData?.title || 'Privacy Policy'}</h1>
        {typeof privacyData?.content === 'string' ? (
          <div dangerouslySetInnerHTML={{ __html: privacyData.content }} />
        ) : (
          <p>Privacy Policy is being updated...</p>
        )}
      </div>
    </div>
  )
}

export default Privacy
