import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Terminal,
  Server,
  GitBranch,
  Box,
  Cloud,
  Shield,
  Workflow,
  BarChart2,
  Network,
  ArrowRight,
  BookOpen,
} from 'lucide-react'
import { button } from '@/lib/button'

export const metadata: Metadata = {
  title: 'DevOps Roadmap',
  description:
    'Structured progression from version control and containers to CI/CD, Kubernetes, IaC, cloud, security, and observability.',
  alternates: { canonical: '/getting-started' },
}

const ROADMAP_STEPS = [
  {
    step: '01',
    level: 'Beginner',
    title: 'Version Control & Collaboration',
    description:
      'Master Git branching models, rebase workflows, interactive staging, pull requests, and repository automation.',
    icon: GitBranch,
    tools: [
      { name: 'GitHub & Git', href: '/docs/version-control/github' },
      { name: 'GitLab', href: '/docs/version-control/gitlab' },
      { name: 'Bitbucket', href: '/docs/version-control/bitbucket' },
    ],
    link: '/docs/version-control/github',
  },
  {
    step: '02',
    level: 'Beginner',
    title: 'Containers with Docker & Podman',
    description:
      'Build lean multi-stage images, manage volumes and networks, run compose stacks, and debug container processes.',
    icon: Box,
    tools: [
      { name: 'Docker', href: '/docs/containerization/docker' },
      { name: 'Podman', href: '/docs/containerization/podman' },
      { name: 'CRI-O', href: '/docs/containerization/cri-o' },
    ],
    link: '/docs/containerization/docker',
  },
  {
    step: '03',
    level: 'Intermediate',
    title: 'Continuous Integration & Delivery (CI/CD)',
    description:
      'Design automated pipelines, matrix testing, secret management, container publishing, and deployment gates.',
    icon: Workflow,
    tools: [
      { name: 'GitHub Actions', href: '/docs/ci-cd/github-actions' },
      { name: 'GitLab CI', href: '/docs/ci-cd/gitlab-ci' },
      { name: 'Jenkins', href: '/docs/ci-cd/jenkins' },
      { name: 'CircleCI', href: '/docs/ci-cd/circleci' },
    ],
    link: '/docs/ci-cd/github-actions',
  },
  {
    step: '04',
    level: 'Intermediate',
    title: 'Kubernetes Orchestration & Helm',
    description:
      'Deploy Pods, Deployments, StatefulSets, Services, Ingresses, RBAC, NetworkPolicies, and package apps with Helm.',
    icon: Terminal,
    tools: [
      { name: 'Kubernetes', href: '/docs/containerization/kubernetes' },
      { name: 'Helm', href: '/docs/containerization/helm' },
      { name: 'OpenShift', href: '/docs/containerization/openshift' },
    ],
    link: '/docs/containerization/kubernetes',
  },
  {
    step: '05',
    level: 'Advanced',
    title: 'Infrastructure as Code (IaC)',
    description:
      'Provision reproducible cloud environments with Terraform state locking, modules, and configure nodes with Ansible.',
    icon: Server,
    tools: [
      { name: 'Terraform', href: '/docs/infrastructure-management/terraform' },
      { name: 'Ansible', href: '/docs/infrastructure-management/ansible' },
      { name: 'Chef', href: '/docs/infrastructure-management/chef' },
      { name: 'Puppet', href: '/docs/infrastructure-management/puppet' },
    ],
    link: '/docs/infrastructure-management/terraform',
  },
  {
    step: '06',
    level: 'Advanced',
    title: 'Cloud Platforms (AWS, Azure, GCP)',
    description:
      'Architect scalable VPC networks, manage IAM roles, configure object storage, EKS clusters, and cloud databases.',
    icon: Cloud,
    tools: [
      { name: 'AWS', href: '/docs/cloud/aws' },
      { name: 'Azure', href: '/docs/cloud/azure' },
      { name: 'GCP', href: '/docs/cloud/gcp' },
      { name: 'EKS on AWS', href: '/docs/cloud/kubernetes-on-aws' },
      { name: 'Terraform on AWS', href: '/docs/cloud/terraform-on-aws' },
    ],
    link: '/docs/cloud/aws',
  },
  {
    step: '07',
    level: 'Advanced',
    title: 'Service Mesh & Edge Networking',
    description:
      'Enforce zero-trust mTLS, canary traffic splitting, service discovery, and dynamic Envoy proxy routing.',
    icon: Network,
    tools: [
      { name: 'Istio', href: '/docs/networking/istio' },
      { name: 'Consul', href: '/docs/networking/consul' },
      { name: 'Envoy', href: '/docs/networking/envoy' },
      { name: 'Linkerd', href: '/docs/networking/linkerd' },
    ],
    link: '/docs/networking/istio',
  },
  {
    step: '08',
    level: 'Expert',
    title: 'Security, Secrets & Compliance',
    description:
      'Implement dynamic credentials with HashiCorp Vault, container vulnerability scanning with Trivy, and SonarQube.',
    icon: Shield,
    tools: [
      { name: 'HashiCorp Vault', href: '/docs/security/hashicorp-vault' },
      { name: 'Trivy', href: '/docs/security/trivy' },
      { name: 'SonarQube', href: '/docs/security/sonarqube' },
      { name: 'AquaSec', href: '/docs/security/aquasec' },
    ],
    link: '/docs/security/hashicorp-vault',
  },
  {
    step: '09',
    level: 'Expert',
    title: 'Observability & Monitoring',
    description:
      'Collect metrics with Prometheus, write PromQL alerts, create Grafana dashboards, and aggregate logs with ELK.',
    icon: BarChart2,
    tools: [
      { name: 'Prometheus', href: '/docs/monitoring/prometheus' },
      { name: 'Grafana', href: '/docs/monitoring/grafana' },
      { name: 'ELK Stack', href: '/docs/monitoring/elk-stack' },
      { name: 'CloudWatch', href: '/docs/monitoring/cloudwatch' },
      { name: 'Nagios', href: '/docs/monitoring/nagios' },
    ],
    link: '/docs/monitoring/prometheus',
  },
]

export default function GettingStartedPage() {
  return (
    <div className="mx-auto max-w-[80rem] border-x border-fd-border bg-fd-background">
      {/* Header */}
      <section className="border-b border-fd-border px-6 py-14 text-center sm:px-10 sm:py-20">
        <div className="mb-4 inline-flex items-center gap-2 border border-fd-border bg-fd-card px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-fd-foreground">
          <span className="size-1.5 rounded-full bg-fd-primary" />
          <span>Career Path &amp; Skill Tree</span>
        </div>

        <h1 className="text-3xl font-medium tracking-tight text-fd-foreground sm:text-5xl">
          DevOps Engineer Learning Roadmap
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-fd-muted-foreground">
          A battle-tested progression guide from version control and containers to production
          Kubernetes clusters, cloud architectures, and observability.
        </p>
      </section>

      {/* Roadmap List */}
      <section className="border-b border-fd-border px-6 py-12 sm:px-10 sm:py-16">
        <div className="grid-cells grid-cols-1">
          {ROADMAP_STEPS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.step}
                className="flex flex-col items-start justify-between gap-5 bg-fd-background p-6 transition-colors hover:bg-fd-card/50 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center border border-fd-border bg-fd-card font-mono text-sm font-bold text-fd-primary">
                    <Icon className="size-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-xs font-bold text-fd-primary">
                        STAGE {item.step} //
                      </span>
                      <span className="border border-fd-border bg-fd-card px-1.5 py-0.5 text-[10px] uppercase text-fd-muted-foreground">
                        {item.level}
                      </span>
                    </div>
                    <h2 className="mt-1 text-base font-semibold text-fd-foreground">
                      {item.title}
                    </h2>
                    <p className="mt-1 max-w-xl text-xs leading-relaxed text-fd-muted-foreground">
                      {item.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px]">
                      {item.tools.map((t) => (
                        <Link
                          key={t.href}
                          href={t.href}
                          className="border border-fd-border bg-fd-card px-2 py-0.5 text-fd-muted-foreground transition-colors hover:border-fd-primary/60 hover:bg-fd-accent hover:text-fd-foreground"
                        >
                          {t.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <Link href={item.link} className={`${button('secondary')} shrink-0`}>
                  <span>Open Stage</span>
                  <ArrowRight className="ms-2 size-3.5" />
                </Link>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Box */}
      <section className="border-b border-fd-border bg-fd-card/40 px-6 py-12 text-center sm:px-10 sm:py-16">
        <h2 className="text-2xl font-medium tracking-tight text-fd-foreground">
          Ready to start with the commands?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-fd-muted-foreground">
          Jump straight into any of our 35 verified cheatsheets to get instant copy-pasteable
          commands and recipes.
        </p>
        <div className="mt-6 flex justify-center">
          <Link href="/docs" className={button('primary')}>
            <BookOpen className="me-2 size-4" />
            <span>Explore All Cheatsheets</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
