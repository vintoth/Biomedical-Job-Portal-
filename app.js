const jobsData = [
{
id: 1,
title: "Senior Biomedical Engineer",
company: "Apollo MedTech Systems",
location: "Bengaluru, India",
category: "Biomedical Engineering",
type: "On-site",
salary: "$75,000 - $95,000 / yr",
skills: ["IEC 60601", "Medical Imaging", "Clinical Maintenance", "Calibration"]
},
{
id: 2,
title: "Medical Device R&D Engineer",
company: "CardioPulse Innovations",
location: "Boston, MA",
category: "Medical Devices",
type: "Hybrid",
salary: "$95,000 - $120,000 / yr",
skills: ["SolidWorks", "ISO 13485", "Design Verification", "Class III Devices"]
},
{
id: 3,
title: "Regulatory Affairs Specialist (FDA / EU MDR)",
company: "BioVanguard Diagnostics",
location: "Remote",
category: "Quality & Regulatory",
type: "Remote",
salary: "$90,000 - $115,000 / yr",
skills: ["FDA 510(k)", "EU MDR", "CAPA", "Risk Management ISO 14971"]
},
{
id: 4,
title: "Clinical Research & Biotech Associate",
company: "Genomix Therapeutics",
location: "Hyderabad, India",
category: "Biotech Research",
type: "On-site",
salary: "$65,000 - $82,000 / yr",
skills: ["HPLC", "Molecular Diagnostics", "GCP", "Clinical Trials"]
},
{
id: 5,
title: "Quality Assurance Lead - Surgical Robotics",
company: "NeuroNav Robotics",
location: "San Jose, CA",
category: "Quality & Regulatory",
type: "Hybrid",
salary: "$115,000 - $140,000 / yr",
skills: ["QMS", "ISO 13485", "Audit Management", "Root Cause Analysis"]
},
{
id: 6,
title: "Bioprocess Development Scientist",
company: "NovaCell Biologics",
location: "Cambridge, UK",
category: "Biotech Research",
type: "On-site",
salary: "$80,000 - $105,000 / yr",
skills: ["Upstream Bioprocessing", "Cell Culture", "GMP", "Assay Validation"]
}
];
const jobsListEl = document.getElementById("jobsList");
const jobCountEl = document.getElementById("jobCount");
const searchInputEl = document.getElementById("searchInput");
const categoryFilterEl = document.getElementById("categoryFilter");
const typeFilterEl = document.getElementById("typeFilter");
const searchBtnEl = document.getElementById("searchBtn");
function renderJobs(jobs) {
jobCountEl.textContent = `Showing ${jobs.length} job${jobs.length === 1 ? "" : "s"}`;
if (jobs.length === 0) {
jobsListEl.innerHTML = `<p class="job-company">No matching biomedical jobs found. Try
adjusting your search or filter criteria.</p>`;
return;
}
jobsListEl.innerHTML = jobs
.map(
(job) => `
<article class="job-card">
<div>
<div class="job-meta">
<span class="badge">${job.category}</span>
<span>${job.type}</span>
</div>
<h3 class="job-title">${job.title}</h3>
<p class="job-company">${job.company} &bull; ${job.location}</p>
<div class="job-details">
<span><strong>Compensation:</strong> ${job.salary}</span>
</div>
<div class="skill-tags">
${job.skills.map((skill) => `<span class="skill-tag">${skill}</span>`).join("")}
</div>
</div>
<button class="btn btn-primary btn-block" onclick="openApplyModal(${job.id})">Apply
Now</button>
</article>
`
)
.join("");
}
function filterJobs() {
const query = searchInputEl.value.trim().toLowerCase();
const category = categoryFilterEl.value;
const workType = typeFilterEl.value;
const filtered = jobsData.filter((job) => {
const matchesCategory = category === "ALL" || job.category === category;
const matchesType = workType === "ALL" || job.type === workType;
const matchesQuery =
!query ||
job.title.toLowerCase().includes(query) ||
job.company.toLowerCase().includes(query) ||
job.location.toLowerCase().includes(query) ||
job.skills.some((s) => s.toLowerCase().includes(query));
return matchesCategory && matchesType && matchesQuery;
});
renderJobs(filtered);
}
searchBtnEl.addEventListener("click", filterJobs);
searchInputEl.addEventListener("input", filterJobs);
categoryFilterEl.addEventListener("change", filterJobs);
typeFilterEl.addEventListener("change", filterJobs);
document.querySelectorAll(".category-card").forEach((card) => {
card.addEventListener("click", () => {
categoryFilterEl.value = card.dataset.category;
filterJobs();
document.getElementById("jobs").scrollIntoView({ behavior: "smooth" });
});
});
// Post Job Modal
const postJobModal = document.getElementById("postJobModal");
document.getElementById("openPostModalBtn").addEventListener("click", () => {
postJobModal.classList.remove("hidden");
});
document.getElementById("closePostModalBtn").addEventListener("click", () => {
postJobModal.classList.add("hidden");
});
document.getElementById("postJobForm").addEventListener("submit", (e) => {
e.preventDefault();
const newJob = {
id: Date.now(),
title: document.getElementById("postTitle").value.trim(),
company: document.getElementById("postCompany").value.trim(),
location: document.getElementById("postLocation").value.trim(),
category: document.getElementById("postCategory").value,
type: document.getElementById("postType").value,
salary: document.getElementById("postSalary").value.trim(),
skills: document
.getElementById("postSkills")
.value.split(",")
.map((s) => s.trim())
.filter(Boolean)
};
jobsData.unshift(newJob);
e.target.reset();
postJobModal.classList.add("hidden");
filterJobs();
});
// Apply Job Modal
const applyJobModal = document.getElementById("applyJobModal");
const applyFeedbackEl = document.getElementById("applyFeedback");
window.openApplyModal = function (jobId) {
const job = jobsData.find((j) => j.id === jobId);
if (!job) return;
document.getElementById("applyJobId").value = job.id;
document.getElementById("applyModalTitle").textContent = `Apply: ${job.title} at
${job.company}`;
applyFeedbackEl.textContent = "";
applyJobModal.classList.remove("hidden");
};
document.getElementById("closeApplyModalBtn").addEventListener("click", () => {
applyJobModal.classList.add("hidden");
});
document.getElementById("applyJobForm").addEventListener("submit", (e) => {
e.preventDefault();
const applicantName = document.getElementById("applicantName").value.trim();
applyFeedbackEl.textContent = `Thank you, ${applicantName}. Your application has been
submitted.`;
setTimeout(() => {
e.target.reset();
applyJobModal.classList.add("hidden");
}, 1400);
});
// Job Alerts Subscription
document.getElementById("alertForm").addEventListener("submit", (e) => {
e.preventDefault();
const email = document.getElementById("alertEmail").value.trim();
const domain = document.getElementById("alertDomain").value;
document.getElementById("alertFeedback").textContent = `Subscribed ${email} to ${domain}
job alerts.`;
e.target.reset();
});
renderJobs(jobsData);
