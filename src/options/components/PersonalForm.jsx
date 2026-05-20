import React from 'react';

export default function PersonalForm({ profile, onUpdate }) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-white mb-4">Personal Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="input-label">Full Name</label>
          <input
            type="text"
            className="input-field"
            placeholder="John Doe"
            value={profile.fullName}
            onChange={(e) => onUpdate('fullName', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Email</label>
          <input
            type="email"
            className="input-field"
            placeholder="john@example.com"
            value={profile.email}
            onChange={(e) => onUpdate('email', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Phone</label>
          <input
            type="tel"
            className="input-field"
            placeholder="+91 9876543210"
            value={profile.phone}
            onChange={(e) => onUpdate('phone', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Gender</label>
          <select
            className="input-field"
            value={profile.gender}
            onChange={(e) => onUpdate('gender', e.target.value)}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Non-binary">Non-binary</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>

        <div>
          <label className="input-label">Date of Birth</label>
          <input
            type="date"
            className="input-field"
            value={profile.dateOfBirth}
            onChange={(e) => onUpdate('dateOfBirth', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Country</label>
          <input
            type="text"
            className="input-field"
            placeholder="India"
            value={profile.country}
            onChange={(e) => onUpdate('country', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">State / Province</label>
          <input
            type="text"
            className="input-field"
            placeholder="Maharashtra"
            value={profile.state}
            onChange={(e) => onUpdate('state', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">City</label>
          <input
            type="text"
            className="input-field"
            placeholder="Mumbai"
            value={profile.city}
            onChange={(e) => onUpdate('city', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Postal Code</label>
          <input
            type="text"
            className="input-field"
            placeholder="400001"
            value={profile.postalCode}
            onChange={(e) => onUpdate('postalCode', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Address</label>
          <input
            type="text"
            className="input-field"
            placeholder="123 Main St"
            value={profile.address}
            onChange={(e) => onUpdate('address', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Languages</label>
          <input
            type="text"
            className="input-field"
            placeholder="English, Hindi, Urdu"
            value={profile.languages}
            onChange={(e) => onUpdate('languages', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Age</label>
          <input
            type="number"
            className="input-field"
            placeholder="25"
            value={profile.age}
            onChange={(e) => onUpdate('age', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Pronouns</label>
          <input
            type="text"
            className="input-field"
            placeholder="he/him, she/her, they/them"
            value={profile.pronouns}
            onChange={(e) => onUpdate('pronouns', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Marital Status</label>
          <select
            className="input-field"
            value={profile.maritalStatus}
            onChange={(e) => onUpdate('maritalStatus', e.target.value)}
          >
            <option value="">Select Status</option>
            <option value="Single">Single</option>
            <option value="Married">Married</option>
            <option value="Divorced">Divorced</option>
            <option value="Widowed">Widowed</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>

        <div>
          <label className="input-label">Nationality</label>
          <input
            type="text"
            className="input-field"
            placeholder="Indian"
            value={profile.nationality}
            onChange={(e) => onUpdate('nationality', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Address Line 2</label>
          <input
            type="text"
            className="input-field"
            placeholder="Apt 4B, Floor 2"
            value={profile.addressLine2}
            onChange={(e) => onUpdate('addressLine2', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Landmark</label>
          <input
            type="text"
            className="input-field"
            placeholder="Near Central Park"
            value={profile.landmark}
            onChange={(e) => onUpdate('landmark', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Hometown</label>
          <input
            type="text"
            className="input-field"
            placeholder="Delhi"
            value={profile.hometown}
            onChange={(e) => onUpdate('hometown', e.target.value)}
          />
        </div>

        <div>
          <label className="input-label">Timezone</label>
          <input
            type="text"
            className="input-field"
            placeholder="IST (UTC+5:30)"
            value={profile.timezone}
            onChange={(e) => onUpdate('timezone', e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="input-label">Bio / Professional Summary</label>
        <textarea
          className="input-field min-h-[100px]"
          placeholder="Experienced full stack developer with 5+ years building scalable web applications..."
          value={profile.bio}
          onChange={(e) => onUpdate('bio', e.target.value)}
        />
      </div>
    </div>
  );
}
