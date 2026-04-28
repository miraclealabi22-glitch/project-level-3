import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import InputField from '../components/ui/InputField';
import Button from '../components/ui/Button';
import { Plus, Trash2, Calendar, Globe, Lock } from 'lucide-react';

const CreatePoll = () => {
  const [options, setOptions] = useState(['', '']);
  const [isPrivate, setIsPrivate] = useState(false);

  const addOption = () => {
    setOptions([...options, '']);
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  return (
    <DashboardLayout>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="card-custom border-0 bg-white">
            <h4 className="fw-bold mb-4">Create a New Poll</h4>
            
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="mb-4">
                <InputField 
                  label="Poll Question" 
                  placeholder="e.g., What should we have for lunch?" 
                  className="mb-0"
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium text-muted">Options</label>
                {options.map((_, index) => (
                  <div key={index} className="d-flex align-items-center gap-2 mb-2">
                    <input 
                      type="text" 
                      className="form-control p-3 rounded-3 bg-light border-0" 
                      placeholder={`Option ${index + 1}`} 
                    />
                    {options.length > 2 && (
                      <button 
                        type="button" 
                        className="btn btn-link text-danger p-2"
                        onClick={() => removeOption(index)}
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                ))}
                <button 
                  type="button" 
                  className="btn btn-link text-primary-custom text-decoration-none fw-medium p-0 mt-2 d-flex align-items-center gap-1"
                  onClick={addOption}
                >
                  <Plus size={18} /> Add another option
                </button>
              </div>

              <div className="row g-4 mb-4">
                <div className="col-12 col-md-6">
                  <label className="form-label fw-medium text-muted d-flex align-items-center gap-2">
                    <Calendar size={18} /> Deadline
                  </label>
                  <input type="datetime-local" className="form-control p-3 rounded-3 bg-light border-0" />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label fw-medium text-muted d-flex align-items-center gap-2">
                    {isPrivate ? <Lock size={18} /> : <Globe size={18} />} Visibility
                  </label>
                  <div className="d-flex align-items-center gap-3 h-100 bg-light rounded-3 px-3">
                    <div className="form-check form-switch mb-0">
                      <input 
                        className="form-check-input" 
                        type="checkbox" 
                        id="visibilityToggle" 
                        checked={isPrivate}
                        onChange={() => setIsPrivate(!isPrivate)}
                      />
                      <label className="form-check-label ms-2" htmlFor="visibilityToggle">
                        {isPrivate ? 'Private Poll' : 'Public Poll'}
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {isPrivate && (
                <div className="mb-4">
                  <InputField 
                    label="Allowed Users (comma separated emails)" 
                    placeholder="user1@example.com, user2@example.com" 
                  />
                </div>
              )}

              <hr className="my-4" />

              <div className="d-flex justify-content-end gap-3">
                <Button variant="light" className="px-4">Cancel</Button>
                <Button className="px-5">Create Poll</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreatePoll;
