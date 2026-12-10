// Cloud Computing course handout (CHO). Module titles, periods and topic text
// are taken from the supplied handout; do not add modules here.
const cc = {
  code: 'CC',
  title: 'Cloud Computing',
  faculty: 'S Bosu Babu',
  modules: [
    {
      number: '01',
      title: 'Fundamental Cloud Computing and Virtualization',
      periods: 10,
      topics: [
        'Cloud Computing: origin and influences, basic concepts and terminology, goals and benefits, risks and challenges, roles and boundaries, and cloud characteristics.',
        'Introduction to Virtualization: characteristics, taxonomy of virtualization technologies, and pros and cons of virtualization.',
        'Virtualization technologies: Xen, VMware and Hyper-V.'
      ]
    },
    {
      number: '02',
      title: 'Understanding Cloud Models and Architectures',
      periods: 8,
      topics: [
        'Cloud Models: NIST model, Cloud Cube model, deployment models — public, private, hybrid and community; service models — IaaS, PaaS and SaaS.',
        'Understanding Cloud Architecture: exploring the cloud computing stack — composability, infrastructure, platforms, virtual appliances, communication protocols and applications.',
        'Connecting to the Cloud: the Jolicloud Netbook OS and Chromium OS — the browser as an operating system.'
      ]
    },
    {
      number: '03',
      title: 'Understanding Cloud Services, Applications and Capacity Planning',
      periods: 9,
      topics: [
        'Understanding Cloud Services and Applications: Infrastructure as a Service (IaaS) — IaaS workloads, pods, aggregation and silos; Platform as a Service (PaaS); Software as a Service (SaaS) — SaaS characteristics, Open SaaS and SOA, Salesforce.com and CRM SaaS.',
        'Identity as a Service (IDaaS): identity, networked identity service classes, identity system codes of conduct, and IDaaS interoperability.',
        'Compliance as a Service (CaaS).',
        'Capacity Planning — defining baseline and metrics: baseline measurements, system metrics, load testing, resource ceilings, server and instance types; network capacity and scaling.'
      ]
    },
    {
      number: '04',
      title: 'Exploring Platform as a Service (PaaS)',
      periods: 10,
      topics: [
        'PaaS Application Frameworks: Drupal, Eccentex AppBase 3.0, LongJump, Squarespace, WaveMaker and Wolf Frameworks.',
        'Exploring Platform as a Service using Google Web Services: surveying the Google application portfolio, Google Toolkit and working with the Google App Engine.',
        'Exploring Platform as a Service using Microsoft Cloud Services: exploring Microsoft cloud services, defining the Windows Azure Platform, Windows Live — Windows Live Essentials, Windows Live Home and Windows Live for Mobile.'
      ]
    },
    {
      number: '05',
      title: 'Exploring Infrastructure as a Service (IaaS)',
      periods: 8,
      topics: [
        'Understanding Amazon Web Services: AWS components and services, and working with the Elastic Compute Cloud (EC2) — Amazon Machine Images, pricing models, system images and software, creating an account and instance on EC2.',
        'Working with Amazon storage systems: Amazon Simple Storage Service (S3), Amazon Elastic Block Store (EBS) and CloudFront.',
        'Understanding Amazon database services: Amazon SimpleDB, Amazon Relational Database Service (RDS) and choosing a database for AWS.'
      ]
    }
  ]
}

export const totalPeriods = cc.modules.reduce((n, m) => n + m.periods, 0)
export default cc
