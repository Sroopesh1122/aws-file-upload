
File Upload using S3 Bucket
====================================================


1. Create S3 Bucket
      - Enter bucket name
      - Block all public access
      - click create bucket
2.Create CloudFront
     -  In origin type brose s3 and seleted the created s3 bucket and create cloudfront
     - cloudfront will automatically add policy to bucket
3.Create IAM users
    -  attach AWSS3FULLACCESS
    - create user
    - open user and click create key
   - copy the region , access key and secret key 


Use this access and secret and region in backend

Flow
----------
Client  - > backend generate presignledUrl ( return upload url and fileurl ) 
- > Client use upload Url with put request to add file to s3 bucket 

then use fileUrl to browse in public