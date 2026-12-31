---
tags: [aws, cloud, security]
title: AWS Certificate Manager (ACM)
aliases: [AWS Certificate Manager (ACM)]
linter-yaml-title-alias: AWS Certificate Manager (ACM)
date created: Monday, July 10th 2023, 12:40:08 am
date modified: Monday, July 10th 2023, 12:40:43 am
---
#aws #cloud #security 

A service fro [AWS](Cloud%20Computing/AWS/AWS.md) which lets you easily provision, manage, and deploy public and private SSL/TLS certificates to be used with other AWS services like [CloudFormation](Cloud%20Computing/AWS/Application%20Integration/CloudFormation.md), [Elastic Beanstalk](Cloud%20Computing/AWS/Compute/EB.md) , [CloudFront](Cloud%20Computing/AWS/Networking/CloudFront.md), [ELB](Cloud%20Computing/AWS/Compute/ELB.md), etc. It uses AWS managed [Certificate Authority](Cyber%20Security/Cryptography/Certificate%20Authority.md) by AWS to provision public [Certificates](Cyber%20Security/Cryptography/Certificate.md). See [[TLS Certificate Authorities]] for general background on CAs.

Can be used to create single, multiple, or wildcard certificates.

You can also create  a Private Certificate Authority and issue private certificates.

Third party certificates can also be imported to ACM.