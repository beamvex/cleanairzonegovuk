# Clean Air Zone Frontend Infrastructure

This directory contains the Terraform configuration for deploying the Clean Air Zone frontend to AWS CloudFront with an S3 origin.

## Infrastructure Components

- S3 bucket for static file hosting
- CloudFront distribution for content delivery
- CloudFront Origin Access Control for secure S3 access
- Appropriate IAM policies and bucket policies

## Prerequisites

1. AWS CLI configured with appropriate credentials
2. Terraform installed (version >= 1.2.0)
3. Built frontend assets

## Usage

1. Initialize Terraform:
```bash
terraform init
```

2. Review the planned changes:
```bash
terraform plan
```

3. Apply the infrastructure:
```bash
terraform apply
```

4. After successful apply, you'll get these outputs:
- CloudFront distribution domain name
- CloudFront distribution ID
- S3 bucket name
- S3 bucket ARN

5. To deploy frontend assets:
```bash
# Build the frontend
cd ../frontend
npm run build

# Sync the build directory with S3
aws s3 sync dist/ s3://YOUR_BUCKET_NAME/

# Invalidate CloudFront cache (optional)
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## Clean Up

To destroy the infrastructure:
```bash
terraform destroy
```
