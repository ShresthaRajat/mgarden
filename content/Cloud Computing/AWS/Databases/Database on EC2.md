---
tags: [aws, cloud, sql, databases, rdbms]
title: Database on EC2
date created: Monday, July 10th 2023, 12:40:08 am
date modified: Monday, July 10th 2023, 12:40:43 am
---
#aws #cloud #sql #databases #rdbms

Create a self managed [EC2](Cloud%20Computing/AWS/Compute/EC2.md) instance with manually configured Database if you want full control and ultimate flexibility unlike of [RDS](Cloud%20Computing/AWS/Databases/RDS.md).

All of the management will be in your hands, like backups, maintenance, update etc.


A major use of database on EC2 will be for alternative to RDS Replication
![](Attachments/Pasted%20image%2020230322225435.png)
Where using Database mirroring through the EC2 instance will be faster and meet the RTO (see [[RPO and RTO]]).
