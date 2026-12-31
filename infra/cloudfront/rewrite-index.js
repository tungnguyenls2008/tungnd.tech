// CloudFront viewer-request function: extensionless paths and directory paths
// serve their prerendered index.html (e.g. /services -> /services/index.html,
// /vi/ -> /vi/index.html) while asset requests with extensions pass through.
function handler(event) {
  var request = event.request;
  var uri = request.uri;
  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
  } else if (!uri.includes('.')) {
    request.uri = uri + '/index.html';
  }
  return request;
}
