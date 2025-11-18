import { useState } from 'react';
import './CreateService.css';

export default function CreateService() {
  const [serviceName, setServiceName] = useState('');
  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [file, setFile] = useState(null);

  const categories = [
    'Graphic Design',
    'Web Development',
    'Writing & Translation',
    'Digital Marketing',
    'Video & Animation',
    'Music & Audio',
    'Programming & Tech',
    'Business',
    'Lifestyle',
    'Other'
  ];

  const handleFileUpload = (event) => {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalCategory = category === 'Other' ? customCategory : category;
    console.log({ serviceName, category: finalCategory, description, price, file });
    alert('Service created successfully!');
  };

  const handleSaveDraft = () => {
    const finalCategory = category === 'Other' ? customCategory : category;
    console.log('Saved as draft:', { serviceName, category: finalCategory, description, price, file });
    alert('Service saved as draft!');
  };

  const handleCancel = () => {
    setServiceName('');
    setCategory('');
    setCustomCategory('');
    setDescription('');
    setPrice('');
    setFile(null);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    // Clear custom category when switching away from "Other"
    if (e.target.value !== 'Other') {
      setCustomCategory('');
    }
  };

  return (
    <div className="create-service-container">
      <div className="create-service-header">
        <h2 className="create-service-subtitle">Create New Service</h2>
        <p className="create-service-description">
          List your service and start earning costs by helping others.
        </p>
      </div>

      <div className="divider"></div>
    
      <form onSubmit={handleSubmit} className="create-service-form">
        <div className="BG">
          {/* Service Name */}
          <div className="form-section">
            <label className="form-label">
              Service Name *
              <input
                type="text"
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                placeholder="e.g., Professional Logo Design"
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
                onChange={handleCategoryChange}
                className="form-select"
                required
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </label>

            {/* Custom Category Input - Shows only when "Other" is selected */}
            {category === 'Other' && (
              <div className="form-section" style={{marginTop: '15px'}}>
                <label className="form-label">
                  Please specify your service category *
                  <input
                    type="text"
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    placeholder="e.g., Personal Training, Event Planning, Consulting..."
                    className="form-input"
                    required
                  />
                </label>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="form-section">
            <label className="form-label">
              Description *
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your service in detail. What will you deliver? What's included?"
                className="form-textarea"
                rows="6"
                required
              />
            </label>
          </div>

          {/* File Upload */}
          <div className="form-section">
            <label className="form-label">
              Service File or Mockup *
              <p className="upload-description">
                Upload a file that best represents your service. This could be a portfolio, 
                a sample (PDF), a video presentation, or a high-quality image.
              </p>
              
              <div className="file-upload-area">
                <input
                  type="file"
                  onChange={handleFileUpload}
                  className="file-input"
                  id="file-upload"
                  accept=".pdf,.png,.jpg,.jpeg,.webp,.mp4"
                />
                <label htmlFor="file-upload" className="file-upload-label">
                  <div className="upload-content">
                    <svg width="64" height="52" viewBox="0 0 64 52" fill="none">
                      <path d="M0 26C0 11.6406 11.6406 0 26 0L38 0C52.3594 0 64 11.6406 64 26C64 40.3594 52.3594 52 38 52H26C11.6406 52 0 40.3594 0 26Z" fill="#F3F4F6"/>
                      <path d="M25.3334 31.333C24.0201 31.3345 22.7524 30.8513 21.7733 29.9761C20.7941 29.1009 20.1723 27.8952 20.0269 26.5899C19.8816 25.2847 20.2229 23.9717 20.9856 22.9025C21.7483 21.8334 22.8786 21.0832 24.1601 20.7957C23.7893 19.0665 24.1207 17.2608 25.0812 15.7759C26.0418 14.291 27.5529 13.2485 29.2821 12.8777C31.0113 12.5069 32.817 12.8383 34.3019 13.7988C35.7868 14.7594 36.8293 16.2705 37.2001 17.9997H37.3334C38.9867 17.998 40.5816 18.6108 41.8085 19.7189C43.0355 20.827 43.8069 22.3515 43.973 23.9964C44.1392 25.6413 43.6882 27.2892 42.7077 28.6203C41.7271 29.9514 40.287 30.8707 38.6668 31.1997M36.0001 27.333L32.0001 23.333M32.0001 23.333L28.0001 27.333M32.0001 23.333V39.333" stroke="#99A1AF" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <p>Click to upload or drag and drop</p>
                    <span>PDF, PNG, JPG, WEBP, or MP4 (max: 5MB)</span>
                  </div>
                </label>
                
                {file && (
                  <div className="file-preview">
                    <span>Selected: {file.name}</span>
                    <button 
                      type="button" 
                      onClick={() => setFile(null)}
                      className="remove-file-btn"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </label>
          </div>

          {/* Price */}
          <div className="form-section">
            <label className="form-label">
              Price in Costs *
              <div className="price-input-container">
                <span className="currency-symbol">$</span>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="..."
                  className="form-input price-input"
                  min="1"
                  required
                />
              </div>
              <p className="price-suggestion">
                Suggested price range: 50-500 coins based on your category
              </p>
            </label>
          </div>
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button type="button" className="save-draft-btn" onClick={handleSaveDraft}>
            Save as Draft
          </button>
          <div className="cancel-publish-container">
            <button type="button" className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
            <button type="submit" className="publish-btn">
              Publish Service
            </button>
          </div>
        </div>
      </form>

      {/* Tips Section */}
      <div className="tips-section">
        <h3 className="tips-title">Tips for a Great Service Listing</h3>
        <ul className="tips-list">
          <li>Use a clear description that highlights what you offer.</li>
          <li>Use a professional image that showcases your work.</li>
          <li>Write a detailed description explaining deliverables and benefits.</li>
          <li>Set a competitive price based on the complexity of your service.</li>
        </ul>
      </div>
    </div>
  );
}