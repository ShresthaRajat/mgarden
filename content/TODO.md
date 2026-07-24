---
tags: [todo, planning]
title: Public Notes Backfill TODO
date created: 2026-04-29
---

Topics to backfill into the public mindGarden vault from work experience. Roll out gradually, scrub anything employer-specific (customer names, internal IPs, account IDs, ALB URLs, internal subdomains, runbooks).

## Cloud Computing / Cloudflare *(new directory)*
1. [x] Cloudflare for SaaS — fallback origin, custom hostnames, SSL validation flow
2. [x] Cloudflare Plans — Free/Pro/Business/Enterprise feature tradeoffs (rulesets, page rule limits, apex proxying)
3. [x] Cloudflare WAF — OWASP CRS, anomaly score, false-positive remediation
4. [x] Cloudflare terraform provider and how annoying it is when changing some records as it then recreates all of the other records like for the waf rules or the IP whitelist.
5. [x] monitoring suspicious traffic from cloudflare security dashboard and finding where the attacks are comming from.


## Data Engineering *(new directory)*
5. [x] Data Lake on S3 — different glacier layers, partitioning, file formats (Parquet, ORC), schema evolution
6. [x] AWS Glue Jobs — Spark/PySpark ETL patterns, how to use pycharm notebooks to simulate local development
7. [x] Athena query patterns — partitioning impact on cost, how athena can help directly query s3
8. [x] AWS DMS — full load + CDC, heterogeneous vs homogeneous, replication instances, gotchas
9. [x] Database Migration patterns — dual-write, backfill + tail, snapshot + replay
10. [x] Anonymization patterns — PII handling for non-prod environments
11. [x] Apache Airflow, and hosting MWAA on aws how dag based approach is better in terms of performance and efficency instead of a full load glue job.

Data Engineering pt 2:
- [x] datawarehouse in redshift and datalake in s3 using parquet. incclude this.
- [x] CDC flow and how it works with DMS, DMS configurations required.


## Serverless *(new directory)*
12. [x] AWS Lambda — execution model, cold starts, memory/CPU coupling, runtime choices
13. [x] API Gateway — REST vs HTTP API, integrations, throttling, custom domains
14. [x] Step Functions — Standard vs Express, state machine patterns, error handling
15. [x] Event-Driven Architecture — EventBridge, SNS+SQS fan-out, DLQs
16. [x] Lambda + RDS pitfalls — connection limits, RDS Proxy
17. [x] Serverless cost models — when serverless beats containers, when it doesn't
18. [x] serverless deployment and how it differes from terraform why some projects suit serverless framework.

## DevOps / IaC *(extend)*
18. [x] Terraform Cloud Workspaces — workspace patterns, variable sets, sensitive vars how it compares to terragrunt on storing variables, state etc
19. [x] Terraform cloud and how to use terraform cli for some specific terraform commands like target and import how we can use a  hybrid approach.
20. [x] Terraform Import Block — TF 1.5+ declarative imports vs `terraform import` CLI
21. [x] Terraform State Drift — recovery patterns (`state rm`, re-import), why drift happens
22. [x] Terraform module composition — shared modules vs root modules
23. [x] CI/CD for Terraform — TFC vs Atlantis vs GitHub Actions
24. [x] Annoying things of terraform clouds

## Disaster Recovery *(new directory)*
23. [x] RPO and RTO — definitions, how to set them link them up with existing topics
24. [x] AWS Backup vs PITR — what is the difference
25. [x] Cross-Region Replication patterns — RDS, S3, costs
26. [x] Backup-account and how to protect from different scenarios (az going down, region going down, account getting hacked) what is the best practice for it.
27. [x] DR concept and how it improves being an Cloud Engineer to make your sites more reliable.

## Containers / Compute *(extend AWS notes)*
28. [x] ECS task roles & execution roles — what each does
29. [x] ECR push patterns — least-privilege CI roles
30. [x] ALB target group health checks — SaaS multi-tenant routing
31. [x] Scheduled tasks and what they are
32. [x] ECS task exec for remote sessions through terminal and how it enables developers, also security mechanism to track naughty commands.

## Search / Observability *(new)*
31. [x] OpenSearch upgrades — blue/green, snapshot strategies
32. [x] CloudWatch alarms — SLO-driven design
33. [x] CloudTrail and how a robust auditing system should be setup. 

## Identity *(extend Cyber Security)*
33. [x] SCIM — provisioning protocol, deprovisioning gotchas
34. [x] Azure AD SSO patterns — redirect URLs, multi-domain apps
35. [x] OAuth redirect_url management — multi-tenant pain

## Networking *(extend DNS.md)*
36. [x] Apex Domain Limitations — why CNAME at apex doesn't work, CNAME flattening, ALIAS/ANAME
37. [x] TLS Certificate Authorities — Let's Encrypt vs Google Trust Services tradeoffs

## Cyber Security *(extend)*
38. [x] Rate Limiting — short-term vs long-term, WAF-level vs app-level
39. [x] Pentest setup patterns — DR-restored environments, scoping

---

## AI / LLM Safety *(new directory)*
40. [ ] Implementing LLM Input Guardrails — patterns for blocking jailbreak / prompt-injection without crippling functionality
41. [ ] Hallucination Detection & Mitigation Strategies — practical detection + correction in production
42. [ ] Agentic Loop Prevention — termination guards for self-querying agents
43. [ ] Building Tool-Using Agents Safely — private ALBs, tool exposure limits, gradual capability rollout
44. [ ] Prompt Engineering for Contextual Boundaries — constraining LLM output to specific knowledge sources
45. [ ] Hiding Sensitive IDs in LLM Outputs — preventing exposure of internal IDs in responses
46. [ ] RAG Loop Prevention & User-Guided Follow-ups — humans-in-the-loop vs autonomous spiral
47. [ ] MCP Server Integration Patterns — co-locating MCP servers with app containers
48. [ ] Testing Tool Availability in Multi-Environment Setups — integration tests for safe MCP/agent endpoints
49. [ ] OpenSearch Index Tagging for LLM Context — metadata tags for smarter AI filtering

## DevOps / Database Operations *(extend)*
50. [ ] Blue-Green Deployments for RDS / OpenSearch — zero-downtime stateful upgrades and rollbacks
51. [ ] Database Major-Version Upgrade Planning — Postgres / OpenSearch / Redis with GC tuning
52. [ ] Garbage Collection Tuning in OpenSearch — diagnosing GC pressure when scaling nodes
53. [ ] Monitoring DB Connection Proxy Health — validating cross-cluster failover proxies pre-use
54. [ ] Data Migration Validation — catching silent column-type changes in ORM migrations

## Cloud Cost & Resource Optimization *(new directory)*
55. [ ] Reserved Instance Procurement & Commitment Management — spotting unmodified-instance bleed and planning RIs
56. [ ] RDS Throughput / IOPS Right-Sizing — matching IOPS to instance-level limits
57. [ ] Lambda Runtime Deprecation Planning — handling AWS EOL deadlines

## Observability *(extend)*
58. [ ] Data Lake Pipeline Stability Patterns — alert tuning, preventing cascading ETL failures
59. [ ] Slack Notifications for Critical Alerts — structured, actionable alerts beyond email/SMS

## Cyber Security *(extend further)*
60. [ ] Scoping Enforcement in Multi-Tenant Systems — catching permission leaks via agent endpoints
61. [ ] IP Whitelisting at Scale — smarter rules vs naive bulk allowlists
62. [ ] JWT Token Redaction in Logs — global redaction without breaking debugging

## Containers / Compute *(extend further)*
63. [ ] Container Service Co-location — Celery + Uvicorn + MCP in one container, tradeoffs

## Disaster Recovery *(extend)*
64. [ ] DR Environment as Pre-Prod Testing Ground — running risky upgrades in DR first

---

## Workflow per topic

1. Pick a topic, mark in-progress
2. Draft note in matching directory using existing frontmatter pattern (tags, title, dates)
3. Scrub employer-specific details
4. Add internal `[[wikilinks]]` to related notes
5. External links to authoritative docs (AWS, Cloudflare, MDN, RFCs)
6. Mark `[x]` when published
