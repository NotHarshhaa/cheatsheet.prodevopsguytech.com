'use client'

import { useDocsSearch } from 'fumadocs-core/search/client'
import { fetchClient } from 'fumadocs-core/search/client/fetch'
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SearchItemType,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search'

const client = fetchClient({ api: '/api/search' })

const POPULAR_ITEMS: SearchItemType[] = [
  {
    id: 'quick-kubernetes',
    type: 'page',
    url: '/docs/containerization/kubernetes',
    content: 'Kubernetes — kubectl commands, pods, deployments, services, and debugging',
  },
  {
    id: 'quick-docker',
    type: 'page',
    url: '/docs/containerization/docker',
    content: 'Docker — container lifecycle, multi-stage Dockerfiles, Buildx, and Compose',
  },
  {
    id: 'quick-terraform',
    type: 'page',
    url: '/docs/infrastructure-management/terraform',
    content: 'Terraform — HCL modules, state management, workspaces, and lock recovery',
  },
  {
    id: 'quick-github-actions',
    type: 'page',
    url: '/docs/ci-cd/github-actions',
    content: 'GitHub Actions — matrix workflows, caching, OIDC cloud auth, and deployments',
  },
  {
    id: 'quick-aws',
    type: 'page',
    url: '/docs/cloud/aws',
    content: 'AWS CLI — EC2, S3, IAM, VPC, EKS, and cloud automation commands',
  },
  {
    id: 'quick-prometheus',
    type: 'page',
    url: '/docs/monitoring/prometheus',
    content: 'Prometheus — PromQL queries, recording rules, and Alertmanager',
  },
  {
    id: 'quick-vault',
    type: 'page',
    url: '/docs/security/hashicorp-vault',
    content: 'HashiCorp Vault — dynamic secrets, leases, policies, and encryption',
  },
  {
    id: 'quick-istio',
    type: 'page',
    url: '/docs/networking/istio',
    content: 'Istio Service Mesh — traffic routing, VirtualServices, gateways, and mTLS',
  },
]

export default function DocsSearchDialog(props: SharedProps) {
  const { search, setSearch, query } = useDocsSearch({ client })

  return (
    <SearchDialog
      search={search}
      onSearchChange={setSearch}
      isLoading={query.isLoading}
      {...props}
    >
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput placeholder="Search commands, tools, flags..." />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList
          items={query.data !== 'empty' ? query.data : null}
          defaultItems={POPULAR_ITEMS}
        />
        <SearchDialogFooter className="flex items-center justify-between font-mono text-[11px] text-fd-muted-foreground">
          <span>35+ DevOps cheatsheets indexed</span>
          <span>ESC to close</span>
        </SearchDialogFooter>
      </SearchDialogContent>
    </SearchDialog>
  )
}
