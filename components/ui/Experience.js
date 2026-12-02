import Entry from "@/components/ui/Entry";

const jobs = [
  {
    title: "System Administrator I",
    company: "MedPOINT Management",
    dates: "04/2022 - Present",
    duties: [
      "Manage and maintain ESXi and vCenter infrastructure supporting 1,000+ users in a highly available environment.",
      "Implement and monitor Veeam backup solutions, ensuring secure, reliable data protection and disaster recovery.",
      "Administer Microsoft 365 tenant, including Exchange, OneDrive, Intune, and Azure AD, improving collaboration and security.",
      "Deploy and manage software for on-premises and remote environments using tools like PDQ Deploy and NinjaOne.",
      "Maintain documentation supporting SOC 1/2 and HITRUST compliance audits.",
      "Automate repetitive tasks using PowerShell to streamline user provisioning, device management, and reporting.",
    ],
  },
  {
    title: "Web Developer",
    company: "Exact Staff",
    dates: "03/2020 - 04/2022",
    duties: [
      "Developed and maintained a job board front end using Next.js, enhancing user experience and engagement.",
      "Built and supported a ReactJS-based employee training portal with TypeScript and GraphQL.",
      "Wrote SQL queries for generating reports and data insights used by executives and HR teams.",
      "Supported IT operations including AD user account management, endpoint configuration, and basic networking.",
      "Created internal tools and scripts to automate tasks, reducing manual workload and support requests.",
    ],
  },
];

export default function Experience() {
  return (
    <div className="space-y-10">
      {jobs.map((job) => (
        <Entry
          key={job.company}
          title={job.title}
          subtitle={job.company}
          dates={job.dates}
        >
          <ul className="list-disc space-y-2 pl-5 leading-relaxed marker:text-orange">
            {job.duties.map((duty) => (
              <li key={duty}>{duty}</li>
            ))}
          </ul>
        </Entry>
      ))}
    </div>
  );
}
