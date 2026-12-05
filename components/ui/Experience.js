import Entry from "@/components/ui/Entry";

const jobs = [
  {
    title: "System Administrator I",
    company: "MedPOINT Management",
    dates: "04/2022 - Present",
    duties: [
      "Manage VMware vSphere and vCenter infrastructure supporting 1,700+ users, including provisioning virtual machines and troubleshooting Windows and virtualization issues.",
      "Administer Microsoft 365 and Microsoft Entra ID, including Exchange Online, multifactor authentication, and Conditional Access policies for company and personal devices.",
      "Lead a phased Microsoft Intune rollout for Windows devices managed through Configuration Manager, validating enrollment with a pilot group.",
      "Manage Veeam backup jobs, test restores, and maintain onsite and offsite backups for disaster recovery.",
      "Gather technical evidence for SOC 1, SOC 2, and HITRUST audits, documenting controls for privileged access, multifactor authentication, and supported software.",
    ],
  },
  {
    title: "Web Developer",
    company: "Exact Staff",
    dates: "03/2020 - 04/2022",
    duties: [
      "Built a Next.js job board with authentication and data fetching, improving user experience and engagement.",
      "Built a ReactJS-based employee training portal with TypeScript and GraphQL, supporting onboarding and employee development.",
      "Developed an Electron digital signage app used across 20+ offices.",
      "Redesigned the corporate WordPress website, contributing to a 26% increase in conversions.",
      "Wrote SQL reports that gave HR and leadership access to operational data.",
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
