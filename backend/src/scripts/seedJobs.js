import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import HrUser from '../models/HrUser.js';
import Job from '../models/Job.js';

dotenv.config();

const inDays = (days) => new Date(Date.now() + days * 86400000);

async function seedJobs() {
  await connectDB(process.env.MONGODB_URI);

  const hr = await HrUser.findOne({ email: 'hr@tycia.org' });
  if (!hr) {
    throw new Error('HR user not found. Run "npm run seed" first.');
  }

  const dummyJobs = [
    {
      title: 'Program Lead – Youth Livelihoods & Entrepreneurship',
      location: 'New Delhi, India',
      workMode: 'Hybrid',
      employmentType: 'Full-time',
      googleFormUrl: 'https://forms.gle/tyciaProgramLead2026',
      expiresAt: inDays(30),
      status: 'active',
      createdBy: hr._id,
      description:
        '<p><strong>About the Role:</strong> We are seeking an experienced <em>Program Lead</em> to design and scale youth entrepreneurship initiatives across North India.</p><ul><li>Lead program strategy, partner coordination, and impact tracking.</li><li>Collaborate with <span style="color:#0f766e">state government stakeholders</span> and community organizations.</li></ul><p>Learn more at <a href="https://tycia.org" target="_blank" rel="noopener noreferrer">TYCIA Foundation</a>.</p>',
    },
    {
      title: 'Research & Impact Analyst',
      location: 'Bangalore, Karnataka, India',
      workMode: 'Remote',
      employmentType: 'Full-time',
      googleFormUrl: 'https://forms.gle/tyciaResearchAnalyst2026',
      expiresAt: inDays(25),
      status: 'active',
      createdBy: hr._id,
      description:
        '<p><strong>Role Overview:</strong> Conduct quantitative and qualitative evaluations of TYCIA incubation cohorts.</p><ul><li>Build monitoring dashboards and synthesize field insights.</li><li>Publish quarterly impact briefs for donors and partners.</li></ul>',
    },
    {
      title: 'Communications & Storytelling Intern',
      location: 'Mumbai, Maharashtra, India',
      workMode: 'Hybrid',
      employmentType: 'Internship',
      googleFormUrl: 'https://forms.gle/tyciaCommsIntern2026',
      expiresAt: inDays(20),
      status: 'active',
      createdBy: hr._id,
      description:
        '<p>Join our communications team for a <strong>3-month paid internship</strong>! You will craft founder spotlights, social media campaigns, and newsletter stories.</p><ul><li>Strong writing and visual storytelling skills required.</li><li>Opportunity to work closely with social entrepreneurs.</li></ul>',
    },
    {
      title: 'Partnerships & Fundraising Consultant',
      location: 'New Delhi, India',
      workMode: 'In Office',
      employmentType: 'Consultant',
      googleFormUrl: 'https://forms.gle/tyciaConsultant2026',
      expiresAt: inDays(45),
      status: 'active',
      createdBy: hr._id,
      description:
        '<p><strong>Engagement:</strong> 6-month advisory role supporting institutional fundraising and CSR partnerships.</p><ul><li>Develop grant proposals and donor engagement decks.</li><li>Represent TYCIA at philanthropy roundtables.</li></ul>',
    },
    {
      title: 'Community Operations Coordinator',
      location: 'Lucknow, Uttar Pradesh, India',
      workMode: 'In Office',
      employmentType: 'Part-time',
      googleFormUrl: 'https://forms.gle/tyciaCommunityOps2026',
      expiresAt: inDays(15),
      status: 'active',
      createdBy: hr._id,
      description:
        '<p>Coordinate local workshops, mentor office hours, and cohort check-ins for grassroot founders in Uttar Pradesh.</p>',
    },
    {
      title: 'Full-Stack Web Developer (Digital Initiatives)',
      location: 'Remote',
      workMode: 'Remote',
      employmentType: 'Contract',
      googleFormUrl: 'https://forms.gle/tyciaWebDev2026',
      expiresAt: inDays(30),
      status: 'active',
      createdBy: hr._id,
      description:
        '<p><strong>Contract (4 months):</strong> Build and maintain internal portals and public web tools using React, Node.js, and MongoDB.</p>',
    },
    {
      title: 'Campus Ambassador (Sample Archived Role)',
      location: 'Delhi, India',
      workMode: 'Remote',
      employmentType: 'Internship',
      googleFormUrl: 'https://forms.gle/tyciaArchivedSample',
      expiresAt: inDays(-5),
      status: 'archived',
      archivedAt: inDays(-5),
      createdBy: hr._id,
      description:
        '<p>This is a sample expired role moved automatically to the HR-only Archive tab.</p>',
    },
  ];

  const inserted = await Job.insertMany(dummyJobs);
  console.log(`Inserted ${inserted.length} dummy job openings.`);
  await mongoose.disconnect();
}

seedJobs().catch((err) => {
  console.error('Failed to seed jobs:', err);
  process.exit(1);
});
