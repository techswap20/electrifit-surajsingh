-- Migration: Update About Page with Rich Content and Team Members
-- This script adds comprehensive about page content with team members

UPDATE pages SET content = JSON_OBJECT(
  'title', 'About ElectriFit',
  'description', 'ElectriFit is a leading provider of premium electrical products and solutions for professionals, contractors, and DIY enthusiasts worldwide. Since our founding in 2015, we have been committed to delivering innovative, reliable, and high-quality electrical components that meet the highest industry standards.',
  'mission', 'To empower professionals and enthusiasts with innovative electrical solutions that combine superior quality, reliability, and affordability, enabling them to achieve their projects safely and efficiently.',
  'vision', 'To become the global leader in electrical products and solutions, recognized for our unwavering commitment to excellence, customer satisfaction, and technological innovation.',
  'image', '',
  'team', JSON_ARRAY(
    JSON_OBJECT(
      'name', 'John Mitchell',
      'role', 'CEO & Founder',
      'image', ''
    ),
    JSON_OBJECT(
      'name', 'Sarah Johnson',
      'role', 'Chief Operating Officer',
      'image', ''
    ),
    JSON_OBJECT(
      'name', 'Mike Chen',
      'role', 'Head of Product Development',
      'image', ''
    ),
    JSON_OBJECT(
      'name', 'Emma Williams',
      'role', 'Director of Customer Service',
      'image', ''
    )
  )
) WHERE page_type = 'about';

-- Alternative: If your MySQL version doesn't support JSON_OBJECT/JSON_ARRAY, use this:
-- UPDATE pages SET content = '{"title":"About ElectriFit","description":"ElectriFit is a leading provider of premium electrical products and solutions for professionals, contractors, and DIY enthusiasts worldwide. Since our founding in 2015, we have been committed to delivering innovative, reliable, and high-quality electrical components that meet the highest industry standards.","mission":"To empower professionals and enthusiasts with innovative electrical solutions that combine superior quality, reliability, and affordability, enabling them to achieve their projects safely and efficiently.","vision":"To become the global leader in electrical products and solutions, recognized for our unwavering commitment to excellence, customer satisfaction, and technological innovation.","image":"","team":[{"name":"John Mitchell","role":"CEO & Founder","image":""},{"name":"Sarah Johnson","role":"Chief Operating Officer","image":""},{"name":"Mike Chen","role":"Head of Product Development","image":""},{"name":"Emma Williams","role":"Director of Customer Service","image":""}]}' WHERE page_type = 'about';
