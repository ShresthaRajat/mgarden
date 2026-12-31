---
tags: [aws, cloud, security, cloud-security]
title: Amazon Macie
aliases: [Amazon Macie]
linter-yaml-title-alias: Amazon Macie
date created: Monday, July 10th 2023, 12:40:08 am
date modified: Monday, July 10th 2023, 12:40:43 am
---
#aws #cloud #security #cloud-security 

A fully managed data security and data privacy software by [AWS](Cloud%20Computing/AWS/AWS.md). It uses ML and pattern matching algorithms to detect sensitive data that are stored in Amazon [S3](Cloud%20Computing/AWS/Storage/S3.md). Useful for [[GDPR]] compliance and pairs well with [[Anonymization Patterns]]. Macie can help prevent exposure of the following sensitive data like:
	- Protected Health Information
	- Regulatory Documents
	- API Keys as well as Secrets Keys.

1. IT can also identify changes to policies and [ACLs](Cloud%20Computing/AWS/Storage/S3.md#S3%20Security). 
2. Can continuously monitor the [[Security Posture|security posture]] of Amazon S3.
3. Generate security findings that you can view using the Macie console, AWS Security Hub, or Amazon [Event Bridge](Cloud%20Computing/AWS/Application%20Integration/EventBridge.md)
4. Manage multiple AWS accounts using AWS Organizations. 

![](Attachments/Pasted%20image%2020230322004334.png)
