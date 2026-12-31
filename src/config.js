// Public runtime config — safe to ship to the browser (no secrets/credentials).
// Contact submissions are accepted by an AWS Lambda Function URL which stores
// each entry in DynamoDB and notifies by SES using its own IAM execution role.
export const CONTACT_ENDPOINT =
  'https://jvy3j4vyaspy7gaeumepsi6yde0zkiwp.lambda-url.ap-southeast-1.on.aws/'

export const CONTACT_EMAIL = 'tungnguyenls2008@gmail.com'
