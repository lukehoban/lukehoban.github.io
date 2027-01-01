---
title: "Programming Languages for Infrastructure, a Decade Later"
date: 2027-01-01T13:27:39-08:00
description: "Pulumi bet on real programming languages for infrastructure. The preview turned out to matter as much as the program."
tags: ["infrastructure", "pulumi", "agents"]
draft: false
---

Pulumi's [first commit](https://github.com/pulumi/pulumi/commit/86f6117640) was in October 2016, when it was a serverless framework called Mu. By the time we launched in June 2018, [the README](https://github.com/pulumi/pulumi/blob/683f80ded8/README.md) said "Skip the YAML and just write code." Four years later I wrote [the post announcing Pulumi YAML](https://www.pulumi.com/blog/pulumi-yaml/).

I still think programming languages were a good bet. But I'd now put more weight on the other half of the system: what you get to review before anything changes.

The choice was never really between programs and desired state. CloudFormation (2011) and Terraform (2014) had already shown that you should describe what you want and let an engine work out how to get there. Pulumi kept that. When a program reaches `new aws.s3.Bucket("site")`, it tells the engine that a bucket should exist, and the engine compares that with the state it recorded last time. AWS CDK has a similar split: the program runs, and a CloudFormation template comes out.

What a language adds is a better way to write the description down. The first version of Pulumi's own backend was in CloudFormation, because we started building it before Pulumi could manage AWS. [When we moved it over](https://www.pulumi.com/blog/how-we-use-pulumi-to-build-pulumi/), copy and paste turned into loops and named functions, and the editor caught mistakes as we typed. Our VPC definition became a class that other people could use. That part worked.

The cost shows up in the preview. Here are two ways to put a file in that bucket:

```typescript
const site = new aws.s3.Bucket("site");

new aws.s3.BucketObjectv2("index", {
    bucket: site.id, key: "index.html", content: "hi",
});

site.id.apply(bucket => new aws.s3.BucketObjectv2("about", {
    bucket, key: "about.html", content: "hi",
}));
```

Both files get deployed. But on a new stack, `pulumi preview` lists only the first. The bucket's ID isn't known yet, so the callback never runs, and the preview doesn't mention what it would have created.

Terraform is stricter. A `for_each` [has to be known](https://developer.hashicorp.com/terraform/language/meta-arguments/for_each) before Terraform changes anything, which is annoying when you run into it. In return, the plan can list the resources it's going to create, even when some of their values are still unknown.

It also took the plan seriously from the start. In version 0.1, if you ran `terraform plan` without saving the result, [it warned you](https://github.com/hashicorp/terraform/blob/v0.1.0/command/plan.go) that it "can't guarantee this is what will execute." In late 2018 I opened [an issue](https://github.com/pulumi/pulumi/issues/2318) because Pulumi had the same gap and no saved plan to close it. The fix was hard for the same reason the language was useful: a Pulumi program can deploy something, look at the result, and then decide what else to create. [Update plans](https://www.pulumi.com/docs/iac/operations/stack-management/update-plans/) arrived in preview in 2022, and they're still opt-in. I wish we'd treated the preview as a contract much earlier.

A full language is also more than many people need. Plenty of infrastructure is a few resources wired together, and YAML is fine for that. HashiCorp tried general-purpose languages on top of Terraform with CDKTF, then [archived it in December 2025](https://github.com/hashicorp/terraform-cdk), saying it hadn't found product-market fit at scale. Pulumi now [runs HCL too](https://www.pulumi.com/docs/iac/languages-sdks/hcl/). The engine doesn't much care which one you pick.

I work on coding agents now, and they make me more confident about both halves. Agents have seen far more TypeScript and Python than any infrastructure DSL, and a compiler gives them errors they can act on. The old objection that operations teams shouldn't have to become programmers also matters less when an agent can write the program.

But an agent can produce a lot of plausible infrastructure code quickly, and reading it all is a poor way to find out that it replaces your database. A Terraform user might say this is the argument for HCL: keep the language small enough that the source is easy to review. I'd rather let the agent use whatever language it writes best, and be strict about the diff. It should list every resource that will change, and once a person or a policy has approved it, the engine should refuse to do anything else.

That means giving up some of what a general-purpose language lets you do. If a program can't say which resources it will create until it's halfway through deploying, I'd want that to be an error by default. In 2019 [I wrote on that issue](https://github.com/pulumi/pulumi/issues/2318#issuecomment-472091411) that a restriction like this would likely break much of the Pulumi code that existed. It probably still would. But when an agent is writing the code, following a stricter rule costs a lot less than it used to.
