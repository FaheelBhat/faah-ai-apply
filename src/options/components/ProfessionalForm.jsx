import React from 'react';

export default function ProfessionalForm({ profile, onUpdate }) {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-white mb-4">Professional Information</h2>

      {/* Current Work */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3">Current Work</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="input-label">Current Company</label>
            <input
              type="text"
              className="input-field"
              placeholder="Acme Corp"
              value={profile.currentCompany}
              onChange={(e) => onUpdate('currentCompany', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Current Role</label>
            <input
              type="text"
              className="input-field"
              placeholder="Senior Software Engineer"
              value={profile.currentRole}
              onChange={(e) => onUpdate('currentRole', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Preferred Role</label>
            <input
              type="text"
              className="input-field"
              placeholder="Full Stack Developer"
              value={profile.preferredRole}
              onChange={(e) => onUpdate('preferredRole', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Years of Experience</label>
            <input
              type="text"
              className="input-field"
              placeholder="5"
              value={profile.yearsOfExperience}
              onChange={(e) => onUpdate('yearsOfExperience', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Salary Expectations</label>
            <input
              type="text"
              className="input-field"
              placeholder="$120,000 - $150,000"
              value={profile.salaryExpectations}
              onChange={(e) => onUpdate('salaryExpectations', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Notice Period</label>
            <input
              type="text"
              className="input-field"
              placeholder="2 weeks"
              value={profile.noticePeriod}
              onChange={(e) => onUpdate('noticePeriod', e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <label className="input-label">Work Authorization</label>
            <input
              type="text"
              className="input-field"
              placeholder="Authorized to work, no sponsorship required"
              value={profile.workAuthorization}
              onChange={(e) => onUpdate('workAuthorization', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Social Handles */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3">Social Handles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="input-label">LinkedIn URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://linkedin.com/in/johndoe"
              value={profile.linkedin}
              onChange={(e) => onUpdate('linkedin', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">GitHub URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://github.com/johndoe"
              value={profile.github}
              onChange={(e) => onUpdate('github', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Portfolio / Website URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://johndoe.dev"
              value={profile.portfolio}
              onChange={(e) => onUpdate('portfolio', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Instagram URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://instagram.com/johndoe"
              value={profile.instagram}
              onChange={(e) => onUpdate('instagram', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Facebook URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://facebook.com/johndoe"
              value={profile.facebook}
              onChange={(e) => onUpdate('facebook', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Twitter / X URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://x.com/johndoe"
              value={profile.twitter}
              onChange={(e) => onUpdate('twitter', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Skills & Experience */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3">Skills & Experience</h3>
        <div className="space-y-4">
          <div>
            <label className="input-label">Skills</label>
            <textarea
              className="input-field min-h-[80px]"
              placeholder="React, Node.js, TypeScript, Python, AWS, Docker..."
              value={profile.skills}
              onChange={(e) => onUpdate('skills', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Experience Summary</label>
            <textarea
              className="input-field min-h-[100px]"
              placeholder="5+ years building scalable web applications..."
              value={profile.experience}
              onChange={(e) => onUpdate('experience', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Education */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3">Education</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="input-label">Education / Degree</label>
            <textarea
              className="input-field min-h-[60px]"
              placeholder="B.S. Computer Science, Stanford University, 2019"
              value={profile.education}
              onChange={(e) => onUpdate('education', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">School / University</label>
            <input
              type="text"
              className="input-field"
              placeholder="Stanford University"
              value={profile.school}
              onChange={(e) => onUpdate('school', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Major / Subject</label>
            <input
              type="text"
              className="input-field"
              placeholder="Computer Science"
              value={profile.major}
              onChange={(e) => onUpdate('major', e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <label className="input-label">Certifications</label>
            <textarea
              className="input-field min-h-[60px]"
              placeholder="AWS Solutions Architect, Google Cloud Professional..."
              value={profile.certifications}
              onChange={(e) => onUpdate('certifications', e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
