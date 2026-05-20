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
            <label className="input-label">Current CTC / Salary</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. 800000 or $80,000"
              value={profile.currentCTC}
              onChange={(e) => onUpdate('currentCTC', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Expected CTC / Salary</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. 1200000 or $120,000"
              value={profile.expectedCTC}
              onChange={(e) => onUpdate('expectedCTC', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Preferred Location</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Bangalore, Remote"
              value={profile.preferredLocation}
              onChange={(e) => onUpdate('preferredLocation', e.target.value)}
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
          <div>
            <label className="input-label">Behance URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://behance.net/johndoe"
              value={profile.behance}
              onChange={(e) => onUpdate('behance', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Dribbble URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://dribbble.com/johndoe"
              value={profile.dribbble}
              onChange={(e) => onUpdate('dribbble', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Kaggle URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://kaggle.com/johndoe"
              value={profile.kaggle}
              onChange={(e) => onUpdate('kaggle', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Medium / Blog URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://medium.com/@johndoe"
              value={profile.medium}
              onChange={(e) => onUpdate('medium', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Stack Overflow URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://stackoverflow.com/users/12345"
              value={profile.stackoverflow}
              onChange={(e) => onUpdate('stackoverflow', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">LeetCode URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://leetcode.com/johndoe"
              value={profile.leetcode}
              onChange={(e) => onUpdate('leetcode', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">HackerRank URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://hackerrank.com/johndoe"
              value={profile.hackerrank}
              onChange={(e) => onUpdate('hackerrank', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">CodeChef URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://codechef.com/users/johndoe"
              value={profile.codechef}
              onChange={(e) => onUpdate('codechef', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Codeforces URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://codeforces.com/profile/johndoe"
              value={profile.codeforces}
              onChange={(e) => onUpdate('codeforces', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">YouTube URL</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://youtube.com/@johndoe"
              value={profile.youtube}
              onChange={(e) => onUpdate('youtube', e.target.value)}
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="input-label">Soft Skills</label>
              <input
                type="text"
                className="input-field"
                placeholder="Leadership, Communication, Teamwork"
                value={profile.softSkills}
                onChange={(e) => onUpdate('softSkills', e.target.value)}
              />
            </div>
            <div>
              <label className="input-label">Programming Languages</label>
              <input
                type="text"
                className="input-field"
                placeholder="JavaScript, Python, Java, C++"
                value={profile.programmingLanguages}
                onChange={(e) => onUpdate('programmingLanguages', e.target.value)}
              />
            </div>
            <div>
              <label className="input-label">Frameworks</label>
              <input
                type="text"
                className="input-field"
                placeholder="React, Angular, Vue, Django"
                value={profile.frameworks}
                onChange={(e) => onUpdate('frameworks', e.target.value)}
              />
            </div>
            <div>
              <label className="input-label">Tools</label>
              <input
                type="text"
                className="input-field"
                placeholder="Git, Docker, Kubernetes, AWS"
                value={profile.tools}
                onChange={(e) => onUpdate('tools', e.target.value)}
              />
            </div>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="input-label">Employment Type</label>
              <select
                className="input-field"
                value={profile.employmentType}
                onChange={(e) => onUpdate('employmentType', e.target.value)}
              >
                <option value="">Select Type</option>
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Contract">Contract</option>
                <option value="Freelance">Freelance</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div>
              <label className="input-label">Experience Months</label>
              <input
                type="number"
                className="input-field"
                placeholder="60"
                value={profile.experienceMonths}
                onChange={(e) => onUpdate('experienceMonths', e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="input-label">Responsibilities</label>
            <textarea
              className="input-field min-h-[80px]"
              placeholder="Led team of 5 developers, Architected microservices..."
              value={profile.responsibilities}
              onChange={(e) => onUpdate('responsibilities', e.target.value)}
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
            <label className="input-label">Degree</label>
            <input
              type="text"
              className="input-field"
              placeholder="Bachelor of Science"
              value={profile.degree}
              onChange={(e) => onUpdate('degree', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">CGPA / GPA</label>
            <input
              type="text"
              className="input-field"
              placeholder="8.5 / 4.0"
              value={profile.cgpa}
              onChange={(e) => onUpdate('cgpa', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Percentage</label>
            <input
              type="text"
              className="input-field"
              placeholder="85%"
              value={profile.percentage}
              onChange={(e) => onUpdate('percentage', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Graduation Year</label>
            <input
              type="text"
              className="input-field"
              placeholder="2019"
              value={profile.graduationYear}
              onChange={(e) => onUpdate('graduationYear', e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <label className="input-label">Achievements</label>
            <textarea
              className="input-field min-h-[60px]"
              placeholder="Dean's List, Hackathon Winner, Published Paper..."
              value={profile.achievements}
              onChange={(e) => onUpdate('achievements', e.target.value)}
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

      {/* Job Preferences */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3">Job Preferences</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="input-label">Relocation</label>
            <select
              className="input-field"
              value={profile.relocation}
              onChange={(e) => onUpdate('relocation', e.target.value)}
            >
              <option value="">Select</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="Maybe">Maybe</option>
            </select>
          </div>
          <div>
            <label className="input-label">Work Mode</label>
            <select
              className="input-field"
              value={profile.workMode}
              onChange={(e) => onUpdate('workMode', e.target.value)}
            >
              <option value="">Select</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Onsite">Onsite</option>
            </select>
          </div>
          <div>
            <label className="input-label">Shift Preference</label>
            <input
              type="text"
              className="input-field"
              placeholder="Day, Night, Flexible"
              value={profile.shiftPreference}
              onChange={(e) => onUpdate('shiftPreference', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Expected Joining Date</label>
            <input
              type="text"
              className="input-field"
              placeholder="Immediately, 30 days"
              value={profile.expectedJoiningDate}
              onChange={(e) => onUpdate('expectedJoiningDate', e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <label className="input-label">Preferred Industry</label>
            <input
              type="text"
              className="input-field"
              placeholder="Tech, Finance, Healthcare"
              value={profile.preferredIndustry}
              onChange={(e) => onUpdate('preferredIndustry', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Legal */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3">Legal</h3>
        <div>
          <label className="input-label">Driving License Number</label>
          <input
            type="text"
            className="input-field"
            placeholder="DL-12345678"
            value={profile.drivingLicense}
            onChange={(e) => onUpdate('drivingLicense', e.target.value)}
          />
        </div>
      </div>

      {/* EEO / Demographic */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3">EEO / Demographic</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="input-label">Ethnicity</label>
            <input
              type="text"
              className="input-field"
              placeholder="Optional"
              value={profile.ethnicity}
              onChange={(e) => onUpdate('ethnicity', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Disability Status</label>
            <input
              type="text"
              className="input-field"
              placeholder="Optional"
              value={profile.disabilityStatus}
              onChange={(e) => onUpdate('disabilityStatus', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Veteran Status</label>
            <input
              type="text"
              className="input-field"
              placeholder="Optional"
              value={profile.veteranStatus}
              onChange={(e) => onUpdate('veteranStatus', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Social / Personal */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3">Social / Personal</h3>
        <div className="space-y-4">
          <div>
            <label className="input-label">Hobbies / Interests</label>
            <textarea
              className="input-field min-h-[60px]"
              placeholder="Photography, Hiking, Reading..."
              value={profile.hobbies}
              onChange={(e) => onUpdate('hobbies', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Volunteer Work</label>
            <textarea
              className="input-field min-h-[60px]"
              placeholder="Teaching coding to underprivileged kids..."
              value={profile.volunteerWork}
              onChange={(e) => onUpdate('volunteerWork', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* References */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3">References</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="input-label">Reference Name</label>
            <input
              type="text"
              className="input-field"
              placeholder="Jane Smith"
              value={profile.referenceName}
              onChange={(e) => onUpdate('referenceName', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Reference Email</label>
            <input
              type="email"
              className="input-field"
              placeholder="jane@example.com"
              value={profile.referenceEmail}
              onChange={(e) => onUpdate('referenceEmail', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Reference Phone</label>
            <input
              type="tel"
              className="input-field"
              placeholder="+91 9876543210"
              value={profile.referencePhone}
              onChange={(e) => onUpdate('referencePhone', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Reference Company</label>
            <input
              type="text"
              className="input-field"
              placeholder="Acme Corp"
              value={profile.referenceCompany}
              onChange={(e) => onUpdate('referenceCompany', e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <label className="input-label">Reference Relationship</label>
            <input
              type="text"
              className="input-field"
              placeholder="Former Manager, Colleague"
              value={profile.referenceRelationship}
              onChange={(e) => onUpdate('referenceRelationship', e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <label className="input-label">Referral Code</label>
            <input
              type="text"
              className="input-field"
              placeholder="REF-12345"
              value={profile.referralCode}
              onChange={(e) => onUpdate('referralCode', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3">Additional Information</h3>
        <div>
          <label className="input-label">Additional Info / Comments</label>
          <textarea
            className="input-field min-h-[80px]"
            placeholder="Any additional information you'd like to share..."
            value={profile.additionalInfo}
            onChange={(e) => onUpdate('additionalInfo', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
