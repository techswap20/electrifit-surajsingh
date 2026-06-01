import React, { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { API_URL } from '../../config/api'

const FAQ = () => {
  const [faqData, setFaqData] = useState(null)
  const [expandedIndex, setExpandedIndex] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFaqContent()
  }, [])

  const fetchFaqContent = async () => {
    try {
      const response = await fetch(`${API_URL}/pages.php`)
      const data = await response.json()
      if (data.success) {
        try {
          const parsed = JSON.parse(data.data.faq)
          setFaqData(parsed)
        } catch (e) {
          setFaqData(null)
        }
      }
    } catch (error) {
      console.error('Error fetching FAQ:', error)
      setFaqData(null)
    } finally {
      setLoading(false)
    }
  }

  const toggleAccordion = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  if (loading) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div>Loading...</div>
      </div>
    )
  }

  if (!faqData || !faqData.faqs || faqData.faqs.length === 0) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: 'var(--muted-bg)', padding: '60px 0' }}>
        <div style={{ background: 'white', borderRadius: '12px', padding: '40px', maxWidth: '900px', margin: '0 auto', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
          <h1 style={{ color: 'var(--primary)', fontSize: '48px', fontWeight: '700', marginBottom: '15px', textAlign: 'center' }}>FAQ</h1>
          <p style={{ color: '#666', textAlign: 'center', lineHeight: '1.8' }}>FAQ content is being updated. Please check back soon.</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--muted-bg)', padding: '60px 0' }}>
      <style>{`
        .faq-container {
          background: white;
          border-radius: 12px;
          padding: 40px;
          max-width: 900px;
          margin: 0 auto 30px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }
        .faq-container h1 {
          color: var(--primary);
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 15px;
          text-align: center;
        }
        .faq-container p {
          color: #666;
          text-align: center;
          margin-bottom: 30px;
          line-height: 1.8;
        }
        .faq-item {
          margin-bottom: 12px;
        }
        .faq-question {
          background: linear-gradient(135deg, rgba(255, 107, 53, 0.1), rgba(255, 165, 0, 0.1));
          border: 1px solid rgba(255, 107, 53, 0.3);
          border-radius: 8px;
          padding: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 600;
          color: var(--primary);
        }
        .faq-question:hover {
          background: linear-gradient(135deg, rgba(255, 107, 53, 0.15), rgba(255, 165, 0, 0.15));
          border-color: rgba(255, 107, 53, 0.5);
          transform: translateX(2px);
        }
        .faq-question.active {
          background: linear-gradient(135deg, rgba(255, 107, 53, 0.2), rgba(255, 165, 0, 0.2));
          border-color: rgba(255, 107, 53, 0.6);
        }
        .faq-answer {
          background: rgba(255, 107, 53, 0.05);
          border: 1px solid rgba(255, 107, 53, 0.2);
          border-top: none;
          border-radius: 0 0 8px 8px;
          padding: 16px;
          color: #555;
          line-height: 1.8;
          animation: slideDown 0.3s ease;
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 500px;
          }
        }
        .faq-icon {
          font-size: 20px;
          transition: transform 0.3s ease;
        }
        .faq-icon.expanded {
          transform: rotate(180deg);
        }
      `}</style>

      <div className="faq-container">
        <h1>{faqData.title || 'Frequently Asked Questions'}</h1>
        {faqData.description && <p>{faqData.description}</p>}
        
        <div style={{ marginTop: '30px' }}>
          {faqData.faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <div
                className={`faq-question ${expandedIndex === index ? 'active' : ''}`}
                onClick={() => toggleAccordion(index)}
              >
                <span>{faq.question}</span>
                <span className={`faq-icon ${expandedIndex === index ? 'expanded' : ''}`}>▼</span>
              </div>
              {expandedIndex === index && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FAQ

