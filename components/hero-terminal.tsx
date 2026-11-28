'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Terminal, Check, Copy, ArrowUpRight } from 'lucide-react'
import { useCopyButton } from 'fumadocs-ui/utils/use-copy-button'

const TABS = [
  {
    id: 'k8s',
    label: 'k8s-pod.yaml',
    tag: 'KUBERNETES',
    href: '/docs/containerization/kubernetes',
    command: 'kubectl apply -f deployment.yaml',
    output: [
      'deployment.apps/production-api created',
      'service/production-api-svc created',
      'horizontalpodautoscaler.autoscaling/production-api-hpa configured',
      '✓ Deployment rolled out successfully: 3/3 replicas available',
    ],
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: production-api
  namespace: production
spec:
  replicas: 3
  selector:
    matchLabels:
      app: production-api
  template:
    metadata:
      labels:
        app: production-api
    spec:
      containers:
      - name: api
        image: ghcr.io/org/api:v2.4.0
        ports:
        - containerPort: 8080
        resources:
          limits:
            cpu: "1"
            memory: "1Gi"
          requests:
            cpu: "250m"
            memory: "256Mi"`,
  },
  {
    id: 'docker',
    label: 'Dockerfile',
    tag: 'DOCKER',
    href: '/docs/containerization/docker',
    command: 'docker buildx build --platform linux/amd64,linux/arm64 -t app:latest .',
    output: [
      '[+] Building 14.2s (18/18) FINISHED',
      ' => [internal] load build definition from Dockerfile',
      ' => => transferring dockerfile: 452B',
      ' => [stage-1 4/4] COPY --from=builder /app/dist ./dist',
      ' => exporting to image (multi-arch manifest)',
      '✓ Successfully built image ghcr.io/org/app:latest',
    ],
    code: `# Multi-stage hardened production Dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --prefer-offline
COPY . .
RUN npm run build

FROM gcr.io/distroless/nodejs22-debian12:nonroot
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
USER nonroot:nonroot
EXPOSE 3000
CMD ["dist/index.js"]`,
  },
  {
    id: 'terraform',
    label: 'main.tf',
    tag: 'TERRAFORM',
    href: '/docs/infrastructure-management/terraform',
    command: 'terraform apply -auto-approve',
    output: [
      'aws_vpc.main: Creating...',
      'aws_eks_cluster.prod: Creating... [still creating... 1m10s]',
      'aws_eks_cluster.prod: Creation complete after 8m42s',
      'Apply complete! Resources: 18 added, 0 changed, 0 destroyed.',
      'Outputs: cluster_endpoint = "https://B4B8.gr7.us-east-1.eks.amazonaws.com"',
    ],
    code: `module "eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "~> 20.0"

  cluster_name    = "production-cluster"
  cluster_version = "1.31"

  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets

  eks_managed_node_groups = {
    compute = {
      instance_types = ["t4g.xlarge"]
      min_size       = 3
      max_size       = 10
      desired_size   = 3
      capacity_type  = "SPOT"
    }
  }
}`,
  },
  {
    id: 'cicd',
    label: 'ci-cd.yml',
    tag: 'GITHUB ACTIONS',
    href: '/docs/ci-cd/github-actions',
    command: 'gh workflow run deploy-production.yml',
    output: [
      '✓ Created workflow_dispatch event for deploy-production.yml',
      'Running job: security-scan (Trivy + SonarQube)... PASS',
      'Running job: container-build-multiarch... PASS',
      'Running job: deploy-canary-kubernetes... PASS',
      '✓ All pipeline checks passed (total time: 2m 18s)',
    ],
    code: `name: Production Deployment
on:
  push:
    tags: ['v*']

jobs:
  verify-and-ship:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Trivy Vulnerability Scanner
        uses: aquasecurity/trivy-action@master
        with:
          scan-type: 'fs'
          severity: 'CRITICAL,HIGH'
      - name: Deploy to Kubernetes Cluster
        uses: azure/k8s-deploy@v5
        with:
          manifests: ./k8s/production.yaml`,
  },
  {
    id: 'promql',
    label: 'alerts.yaml',
    tag: 'PROMETHEUS',
    href: '/docs/monitoring/prometheus',
    command: 'promtool check rules alerts.yaml',
    output: [
      'Checking alerts.yaml',
      '  SUCCESS: 2 rules found',
      '  ✓ HighP99LatencyAlert: P99 > 350ms for 2m',
      '  ✓ PodCrashLooping: restarts > 5 in 15m',
      '✓ All Prometheus rules verified successfully',
    ],
    code: `groups:
- name: production-slo-alerts
  rules:
  - alert: HighP99LatencyAlert
    expr: histogram_quantile(0.99, sum(rate(http_request_duration_seconds_bucket[5m])) by (le)) > 0.35
    for: 2m
    labels:
      severity: critical
    annotations:
      summary: "P99 latency exceeded 350ms SLA"
  - alert: PodCrashLooping
    expr: rate(kube_pod_container_status_restarts_total[15m]) * 60 > 5
    for: 5m
    labels:
      severity: warning`,
  },
]

export function HeroTerminal() {
  const [activeTab, setActiveTab] = useState(0)
  const tab = TABS[activeTab]

  const [copied, onCopy] = useCopyButton(async () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(tab.code)
    }
  })

  return (
    <div className="border border-fd-border bg-fd-card font-mono text-xs">
      {/* Terminal Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-fd-border bg-fd-muted/40 px-3 py-2 sm:px-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-red-500/80" />
            <span className="size-2.5 rounded-full bg-amber-500/80" />
            <span className="size-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-fd-foreground">
            <Terminal className="size-3.5 text-fd-primary" />
            <span>CONSOLE // {tab.label}</span>
          </span>
          <span className="hidden sm:inline border border-fd-border bg-fd-background px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-fd-primary">
            {tab.tag}
          </span>
        </div>

        {/* Tab Switchers + Actions */}
        <div className="flex max-w-full items-center gap-2">
          <div
            role="tablist"
            aria-label="Production manifest examples"
            className="flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0"
          >
            {TABS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeTab === idx}
                onClick={() => setActiveTab(idx)}
                className={`shrink-0 border-b-2 px-2.5 py-1 text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring cursor-pointer ${
                  activeTab === idx
                    ? 'border-fd-primary bg-fd-background font-semibold text-fd-foreground'
                    : 'border-transparent text-fd-muted-foreground hover:text-fd-foreground'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onCopy}
            aria-label={copied ? 'Copied snippet' : `Copy ${tab.label} snippet`}
            className="pressable shrink-0 flex items-center gap-1.5 border border-fd-border bg-fd-background px-2.5 py-1 text-[11px] text-fd-muted-foreground transition-colors hover:border-fd-primary hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="size-3 text-emerald-500" />
                <span className="uppercase text-emerald-500 font-semibold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3" />
                <span className="uppercase">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Terminal Command Execution Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-fd-border bg-fd-background px-4 py-2 text-[11px] text-fd-muted-foreground">
        <div className="flex min-w-0 items-center gap-2 overflow-x-auto">
          <span className="text-fd-primary font-bold select-none">$</span>
          <span className="whitespace-nowrap font-semibold text-fd-foreground">{tab.command}</span>
        </div>
        <Link
          href={tab.href}
          className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-fd-primary hover:underline underline-offset-4"
        >
          <span>Open {tab.tag} Cheatsheet</span>
          <ArrowUpRight className="size-3" />
        </Link>
      </div>

      {/* Code Display Area */}
      <div className="grid grid-cols-1 divide-y divide-fd-border lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Code Content */}
        <div className="max-h-[380px] overflow-auto bg-fd-card/40 p-4 lg:col-span-7">
          <pre className="font-mono text-[12px] leading-relaxed text-fd-foreground">
            <code>{tab.code}</code>
          </pre>
        </div>

        {/* Live Output Simulation */}
        <div className="max-h-[380px] overflow-y-auto bg-fd-background p-4 lg:col-span-5">
          <div className="mb-2 flex items-center justify-between border-b border-fd-border pb-1.5 text-[10px] font-semibold uppercase tracking-widest text-fd-muted-foreground">
            <span>EXECUTION PREVIEW</span>
            <span className="text-emerald-600 dark:text-emerald-400">EXIT 0</span>
          </div>
          <div className="space-y-1.5 text-[11px]">
            {tab.output.map((line, i) => (
              <div
                key={i}
                className={
                  line.startsWith('✓') || line.includes('SUCCESS')
                    ? 'font-semibold text-emerald-600 dark:text-emerald-400'
                    : line.startsWith('Apply complete') ||
                        line.startsWith('Running job') ||
                        line.includes('Outputs:')
                      ? 'font-medium text-fd-primary'
                      : 'text-fd-muted-foreground'
                }
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-fd-border bg-fd-muted/30 px-4 py-1.5 text-[10px] uppercase tracking-wider text-fd-muted-foreground">
        <div className="flex items-center gap-3">
          <span>SYNTAX: VERIFIED</span>
          <span className="text-fd-border">//</span>
          <span>HARDENED DEFAULTS</span>
        </div>
        <div className="flex items-center gap-3">
          <span>FORMAT: YAML · DOCKERFILE · HCL</span>
          <span className="text-fd-border">//</span>
          <span>READY TO COPY</span>
        </div>
      </div>
    </div>
  )
}
