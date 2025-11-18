import { useState } from 'react';
import './CreateDemand.css';

export default function CreateDemand() {
  const [demandTitle, setDemandTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [urgency, setUrgency] = useState('medium');
  const [timeline, setTimeline] = useState('');
  const [skillsRequired, setSkillsRequired] = useState([]);
  const [currentSkill, setCurrentSkill] = useState('');

  const categories = [
    'Web Development',
    'Graphic Design',
    'Content Writing',
    'Digital Marketing',
    'Video Editing',
    'Mobile App Development',
    'Data Analysis',
    'Business Consulting',
    'Translation',
    'Other'
  ];

  const urgencyOptions = [
    { value: 'low', label: 'Low (Within 30 days)', color: '#10b981' },
    { value: 'medium', label: 'Medium (Within 2 weeks)', color: '#f59e0b' },
    { value: 'high', label: 'High (Within 1 week)', color: '#ef4444' },
    { value: 'urgent', label: 'Urgent (Within 3 days)', color: '#dc2626' }
  ];

  const addSkill = () => {
    if (currentSkill.trim() && !skillsRequired.includes(currentSkill.trim())) {
      setSkillsRequired([...skillsRequired, currentSkill.trim()]);
      setCurrentSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkillsRequired(skillsRequired.filter(skill => skill !== skillToRemove));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const demandData = {
      demandTitle,
      category,
      description,
      budget,
      urgency,
      timeline,
      skillsRequired
    };
    console.log('Demand created:', demandData);
    alert('Demand posted successfully!');
    // Reset form
    setDemandTitle('');
    setCategory('');
    setDescription('');
    setBudget('');
    setUrgency('medium');
    setTimeline('');
    setSkillsRequired([]);
  };

  const handleSaveDraft = () => {
    const demandData = {
      demandTitle,
      category,
      description,
      budget,
      urgency,
      timeline,
      skillsRequired
    };
    console.log('Demand saved as draft:', demandData);
    alert('Demand saved as draft!');
  };

  return (
    <div className="create-demand-container">
      <div className="create-demand-header">
        <h2 className="create-demand-title">Create New Demand</h2>
        <p className="create-demand-description">
          Post what you need and let service providers come to you with offers.
        </p>
      </div>

      <div className="divider"></div>

      <form onSubmit={handleSubmit} className="create-demand-form">
        <div className="demand-form-card">
          {/* Demand Title */}
          <div className="form-section">
            <label className="form-label">
              What do you need? *
              <input
                type="text"
                value={demandTitle}
                onChange={(e) => setDemandTitle(e.target.value)}
                placeholder="e.g., Need a professional logo for my startup"
                className="form-input"
                required
              />
            </label>
          </div>

          {/* Category */}
          <div className="form-section">
            <label className="form-label">
              Category *
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="form-select"
                required
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </label>
          </div>

          {/* Description */}
          <div className="form-section">
            <label className="form-label">
              Detailed Description *
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe exactly what you need. Include specific requirements, goals, and any important details..."
                className="form-textarea"
                rows="5"
                required
              />
            </label>
          </div>

          {/* Budget & Timeline */}
          <div className="form-row">
            <div className="form-section">
              <label className="form-label">
                Budget (in Coins) *
                <div className="price-input-container">
                  <span className="currency-symbol">$</span>
                  <input
                    type="number"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="Enter your budget"
                    className="form-input price-input"
                    min="1"
                    required
                  />
                </div>
              </label>
            </div>

            <div className="form-section">
              <label className="form-label">
                Expected Timeline
                <input
                  type="text"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  placeholder="e.g., 2 weeks, 1 month"
                  className="form-input"
                />
              </label>
            </div>
          </div>

          {/* Urgency Level */}
          <div className="form-section">
            <label className="form-label">
              Urgency Level *
              <div className="urgency-options">
                {urgencyOptions.map((option) => (
                  <label key={option.value} className="urgency-option">
                    <input
                      type="radio"
                      value={option.value}
                      checked={urgency === option.value}
                      onChange={(e) => setUrgency(e.target.value)}
                      className="urgency-radio"
                    />
                    <span 
                      className="urgency-label"
                      style={{ borderColor: option.color }}
                    >
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </label>
          </div>

          {/* Skills Required */}
          <div className="form-section">
            <label className="form-label">
              Required Skills or Expertise
              <div className="skills-input-container">
                <input
                  type="text"
                  value={currentSkill}
                  onChange={(e) => setCurrentSkill(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Add required skills (press Enter to add)"
                  className="form-input skills-input"
                />
                <button 
                  type="button" 
                  onClick={addSkill}
                  className="add-skill-btn"
                >
                  Add
                </button>
              </div>
              
              {/* Skills Tags */}
              {skillsRequired.length > 0 && (
                <div className="skills-tags">
                  {skillsRequired.map((skill, index) => (
                    <span key={index} className="skill-tag">
                      {skill}
                      <button 
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="remove-skill-btn"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button type="button" className="save-draft-btn" onClick={handleSaveDraft}>
            Save as Draft
          </button>
          <div className="publish-container">
            <button type="submit" className="publish-demand-btn">
              Post Demand
            </button>
          </div>
        </div>
      </form>

      {/* Tips Section */}
      <div className="tips-section">
        <h3 className="tips-title">Tips for a Great Demand Post</h3>
        <ul className="tips-list">
          <li>Be specific about what you need and your expectations</li>
          <li>Include your budget range to attract relevant providers</li>
          <li>Mention any specific skills or technologies required</li>
          <li>Set a realistic timeline for project completion</li>
          <li>Provide enough context about your project or business</li>
        </ul>
      </div>
    </div>
  );
}